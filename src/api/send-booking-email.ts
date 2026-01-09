import { Resend } from "resend@4.0.2";

const resend = new Resend(
  process.env.RESEND_API_KEY || "your_resend_api_key_here",
);

// Rate limiting: Store request timestamps in memory
const requestLog = new Map<string, number[]>();
const RATE_LIMIT_WINDOW = 60000; // 1 minute
const MAX_REQUESTS = 5; // 5 requests per minute per IP

function checkRateLimit(identifier: string): boolean {
  const now = Date.now();
  const requests = requestLog.get(identifier) || [];

  // Filter out old requests outside the window
  const recentRequests = requests.filter(
    (time) => now - time < RATE_LIMIT_WINDOW,
  );

  if (recentRequests.length >= MAX_REQUESTS) {
    return false;
  }

  recentRequests.push(now);
  requestLog.set(identifier, recentRequests);
  return true;
}

export default async function handler(req: any, res: any) {
  // Only allow POST requests
  if (req.method !== "POST") {
    return res
      .status(405)
      .json({ error: "Method not allowed" });
  }

  try {
    // Rate limiting check
    const identifier =
      req.headers["x-forwarded-for"] ||
      req.connection.remoteAddress ||
      "unknown";
    if (!checkRateLimit(identifier)) {
      return res.status(429).json({
        error: "Too many requests. Please try again later.",
      });
    }

    // Extract and validate form data
    const {
      firstName,
      lastName,
      email,
      phone,
      vehicleType,
      dutyType,
      startDate,
      endDate,
      city,
      travellers,
      requirements,
    } = req.body;

    // Basic validation
    if (!firstName || !lastName || !email || !phone) {
      return res.status(400).json({
        error:
          "Missing required fields: firstName, lastName, email, and phone are required.",
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res
        .status(400)
        .json({ error: "Invalid email address." });
    }

    // Phone validation (basic)
    const phoneRegex = /^[0-9+\-\s()]{10,}$/;
    if (!phoneRegex.test(phone)) {
      return res
        .status(400)
        .json({ error: "Invalid phone number." });
    }

    // Format dates for display
    const formatDate = (dateString: string) => {
      if (!dateString) return "Not specified";
      const date = new Date(dateString);
      return date.toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    };

    // Create HTML email template
    const emailHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Booking Enquiry - Travel Karmaa</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f3f4f6;">
  <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f3f4f6;">
    <tr>
      <td style="padding: 40px 20px;">
        <table role="presentation" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #1f2937 0%, #374151 100%); padding: 40px; text-align: center; border-radius: 8px 8px 0 0;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; letter-spacing: -0.5px;">
                🚗 Travel Karmaa
              </h1>
              <p style="margin: 10px 0 0; color: #d1d5db; font-size: 16px;">
                New Booking Enquiry Received
              </p>
            </td>
          </tr>

          <!-- Alert Banner -->
          <tr>
            <td style="padding: 0 40px;">
              <div style="background-color: #dcfce7; border-left: 4px solid #16a34a; padding: 16px; margin: 30px 0; border-radius: 4px;">
                <p style="margin: 0; color: #166534; font-size: 14px; font-weight: 600;">
                  ✅ New enquiry submitted on ${new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })} at ${new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </td>
          </tr>

          <!-- Customer Information -->
          <tr>
            <td style="padding: 0 40px 30px;">
              <h2 style="margin: 0 0 20px; color: #1f2937; font-size: 20px; border-bottom: 2px solid #dc2626; padding-bottom: 10px;">
                👤 Customer Information
              </h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 12px 0; width: 35%; color: #6b7280; font-size: 14px; font-weight: 600;">
                    Name:
                  </td>
                  <td style="padding: 12px 0; color: #1f2937; font-size: 14px;">
                    ${firstName} ${lastName}
                  </td>
                </tr>
                <tr style="background-color: #f9fafb;">
                  <td style="padding: 12px 0; color: #6b7280; font-size: 14px; font-weight: 600;">
                    Email:
                  </td>
                  <td style="padding: 12px 0;">
                    <a href="mailto:${email}" style="color: #dc2626; text-decoration: none; font-size: 14px;">
                      ${email}
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; color: #6b7280; font-size: 14px; font-weight: 600;">
                    Phone:
                  </td>
                  <td style="padding: 12px 0;">
                    <a href="tel:${phone}" style="color: #dc2626; text-decoration: none; font-size: 14px;">
                      ${phone}
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Booking Details -->
          <tr>
            <td style="padding: 0 40px 30px;">
              <h2 style="margin: 0 0 20px; color: #1f2937; font-size: 20px; border-bottom: 2px solid #dc2626; padding-bottom: 10px;">
                🚙 Booking Details
              </h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 12px 0; width: 35%; color: #6b7280; font-size: 14px; font-weight: 600;">
                    Vehicle Type:
                  </td>
                  <td style="padding: 12px 0; color: #1f2937; font-size: 14px; font-weight: 600;">
                    ${vehicleType || "Not specified"}
                  </td>
                </tr>
                <tr style="background-color: #f9fafb;">
                  <td style="padding: 12px 0; color: #6b7280; font-size: 14px; font-weight: 600;">
                    Duty Type:
                  </td>
                  <td style="padding: 12px 0; color: #1f2937; font-size: 14px;">
                    ${dutyType || "Not specified"}
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; color: #6b7280; font-size: 14px; font-weight: 600;">
                    City:
                  </td>
                  <td style="padding: 12px 0; color: #1f2937; font-size: 14px;">
                    ${city || "Not specified"}
                  </td>
                </tr>
                <tr style="background-color: #f9fafb;">
                  <td style="padding: 12px 0; color: #6b7280; font-size: 14px; font-weight: 600;">
                    Travellers:
                  </td>
                  <td style="padding: 12px 0; color: #1f2937; font-size: 14px;">
                    ${travellers || "Not specified"} ${travellers && parseInt(travellers) === 1 ? "person" : "people"}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Travel Dates -->
          <tr>
            <td style="padding: 0 40px 30px;">
              <h2 style="margin: 0 0 20px; color: #1f2937; font-size: 20px; border-bottom: 2px solid #dc2626; padding-bottom: 10px;">
                📅 Travel Dates
              </h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 12px 0; width: 35%; color: #6b7280; font-size: 14px; font-weight: 600;">
                    Start Date:
                  </td>
                  <td style="padding: 12px 0; color: #1f2937; font-size: 14px;">
                    ${formatDate(startDate)}
                  </td>
                </tr>
                <tr style="background-color: #f9fafb;">
                  <td style="padding: 12px 0; color: #6b7280; font-size: 14px; font-weight: 600;">
                    End Date:
                  </td>
                  <td style="padding: 12px 0; color: #1f2937; font-size: 14px;">
                    ${formatDate(endDate)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Additional Requirements -->
          ${
            requirements
              ? `
          <tr>
            <td style="padding: 0 40px 30px;">
              <h2 style="margin: 0 0 20px; color: #1f2937; font-size: 20px; border-bottom: 2px solid #dc2626; padding-bottom: 10px;">
                📝 Additional Requirements
              </h2>
              <div style="background-color: #f9fafb; padding: 16px; border-radius: 6px; border-left: 4px solid #dc2626;">
                <p style="margin: 0; color: #1f2937; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">
                  ${requirements}
                </p>
              </div>
            </td>
          </tr>
          `
              : ""
          }

          <!-- Action Buttons -->
          <tr>
            <td style="padding: 0 40px 40px;">
              <table role="presentation" style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding-right: 10px;">
                    <a href="mailto:${email}" style="display: block; background-color: #dc2626; color: #ffffff; text-decoration: none; padding: 14px 20px; border-radius: 6px; text-align: center; font-size: 14px; font-weight: 600;">
                      📧 Reply to Customer
                    </a>
                  </td>
                  <td style="padding-left: 10px;">
                    <a href="tel:${phone}" style="display: block; background-color: #16a34a; color: #ffffff; text-decoration: none; padding: 14px 20px; border-radius: 6px; text-align: center; font-size: 14px; font-weight: 600;">
                      📞 Call Customer
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f9fafb; padding: 30px 40px; text-align: center; border-radius: 0 0 8px 8px; border-top: 1px solid #e5e7eb;">
              <p style="margin: 0 0 10px; color: #6b7280; font-size: 14px;">
                <strong style="color: #1f2937;">Travel Karmaa</strong>
              </p>
              <p style="margin: 0 0 5px; color: #9ca3af; font-size: 12px;">
                15+ Years of Excellence in Car Rental Services
              </p>
              <p style="margin: 0; color: #9ca3af; font-size: 12px;">
                📞 +91 9115992500 | 📧 manpreet.singh@karbizz.com
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;

    // Create plain text version for email clients that don't support HTML
    const emailText = `
NEW BOOKING ENQUIRY - TRAVEL KARMAA

Customer Information:
Name: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone}

Booking Details:
Vehicle Type: ${vehicleType || "Not specified"}
Duty Type: ${dutyType || "Not specified"}
City: ${city || "Not specified"}
Travellers: ${travellers || "Not specified"}

Travel Dates:
Start Date: ${formatDate(startDate)}
End Date: ${formatDate(endDate)}

${requirements ? `Additional Requirements:\n${requirements}\n` : ""}

---
This enquiry was submitted on ${new Date().toLocaleString("en-IN")}

Travel Karmaa - 15+ Years of Excellence
Phone: +91 9115992500
Email: manpreet.singh@karbizz.com
    `;

    // Send email using Resend
    const data = await resend.emails.send({
      from: "Travel Karmaa Bookings <onboarding@resend.dev>",
      to: ["manpreet.singh@karbizz.com"],
      replyTo: email,
      subject: `🚗 New Booking Enquiry - ${firstName} ${lastName} | ${vehicleType || "Vehicle Not Specified"}`,
      html: emailHtml,
      text: emailText,
    });

    console.log("Email sent successfully:", data);

    return res.status(200).json({
      success: true,
      message: "Booking enquiry sent successfully!",
      emailId: data.id,
    });
  } catch (error: any) {
    console.error("Error sending email:", error);

    return res.status(500).json({
      error:
        "Failed to send booking enquiry. Please try again or call us directly.",
      details: error.message,
    });
  }
}