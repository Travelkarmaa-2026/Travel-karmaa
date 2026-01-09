import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { ChevronDown, Menu, X, Search, User, Car, Users, Calendar, Building2, Hotel, FileText, Compass, MapPin, Zap, Package, Sparkles, Crown, Bus } from 'lucide-react';
import logoImage from 'figma:asset/986dc31031e31e32a77d2ce341c5b1c75bf8fc56.png';
import { DriverRegistrationForm } from './DriverRegistrationForm';
import { PartnerRegistrationForm } from './PartnerRegistrationForm';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onBookNow: () => void;
}

export function Header({ activeSection, setActiveSection, onBookNow }: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [submenuOpen, setSubmenuOpen] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [closeTimeout, setCloseTimeout] = useState<NodeJS.Timeout | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [registerDropdownOpen, setRegisterDropdownOpen] = useState(false);
  const [registerCloseTimeout, setRegisterCloseTimeout] = useState<NodeJS.Timeout | null>(null);
  const [driverFormOpen, setDriverFormOpen] = useState(false);
  const [partnerFormOpen, setPartnerFormOpen] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    return () => {
      if (closeTimeout) {
        clearTimeout(closeTimeout);
      }
    };
  }, [closeTimeout]);

  useEffect(() => {
    return () => {
      if (registerCloseTimeout) {
        clearTimeout(registerCloseTimeout);
      }
    };
  }, [registerCloseTimeout]);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { 
      id: 'services', 
      label: 'Services',
      hasDropdown: true,
      dropdownItems: [
        { label: 'Corporate Car Hire', link: 'service-corporate' },
        { label: 'Employee Transportation', link: 'service-employee' },
        { label: 'Event Transportation', link: 'service-event' },
        { label: 'Conferences & Delegations', link: 'service-conference' },
        { label: 'Hotel Travel Desk', link: 'service-hotel' },
        { label: 'Long Term Lease & Rental', link: 'service-lease' },
        { label: 'Leisure Car Hire', link: 'service-leisure' },
        { label: 'Point to Point Rental', link: 'service-point' }
      ]
    },
    { 
      id: 'fleet', 
      label: 'Fleet',
      hasDropdown: true,
      dropdownItems: [
        { label: 'SEDAN', link: 'all-fleet-sedan' },
        { label: 'SUV', link: 'all-fleet-suv' },
        { label: 'MUV/MPV', link: 'all-fleet-muvmpv' },
        { label: 'VAN', link: 'all-fleet-van' },
        { label: 'COACH', link: 'all-fleet-coach' }
      ]
    },
    { id: 'cities', label: 'Cities' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleMouseEnter = (itemId: string) => {
    if (closeTimeout) {
      clearTimeout(closeTimeout);
      setCloseTimeout(null);
    }
    setDropdownOpen(itemId);
  };

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => {
      setDropdownOpen(null);
      setSubmenuOpen(null);
    }, 500);
    setCloseTimeout(timeout);
  };

  const handleRegisterMouseEnter = () => {
    if (registerCloseTimeout) {
      clearTimeout(registerCloseTimeout);
      setRegisterCloseTimeout(null);
    }
    setRegisterDropdownOpen(true);
  };

  const handleRegisterMouseLeave = () => {
    const timeout = setTimeout(() => {
      setRegisterDropdownOpen(false);
    }, 300);
    setRegisterCloseTimeout(timeout);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setDropdownOpen(null);
    setSubmenuOpen(null);
  };

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    closeMobileMenu();
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'pt-2' : 'pt-6'}`}>
      {/* Main Navigation */}
      <div className="mx-auto px-6 md:px-12">
        <div className={`bg-white rounded-full shadow-lg px-8 py-4 transition-all duration-300 ${isScrolled ? 'shadow-xl' : ''}`}>
          <div className="flex items-center justify-between gap-8">
            {/* Logo */}
            <div className="flex-shrink-0">
              <img 
                src={logoImage} 
                alt="Travel Karmaa Logo" 
                className="h-10 md:h-12 w-auto cursor-pointer"
                onClick={() => handleNavClick('home')}
              />
            </div>

            {/* Desktop Navigation - Centered */}
            <nav className="hidden lg:flex items-center justify-center flex-1">
              <div className="flex items-center gap-8">
                {navItems.map((item) => (
                  <div 
                    key={item.id} 
                    className="relative"
                    onMouseEnter={() => item.hasDropdown && handleMouseEnter(item.id)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      onClick={() => handleNavClick(item.id === 'fleet' ? 'all-fleet' : item.id)}
                      className={`flex items-center gap-1 py-2 transition-colors duration-200 text-[15px] ${
                        activeSection === item.id
                          ? 'text-gray-900'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {item.label}
                      {item.hasDropdown && (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                  
                    {/* Dropdown Menu */}
                    {item.hasDropdown && dropdownOpen === item.id && (
                      <div className="fixed left-0 right-0 mt-3 z-50">
                        <div className="mx-auto px-6 md:px-12">
                          <div className="bg-white border border-gray-200 shadow-2xl rounded-2xl overflow-hidden">
                            {item.id === 'services' ? (
                              // Mega Menu for Services
                              <div className="py-5 px-6">
                                <div className="grid grid-cols-4 gap-3">
                                  {item.dropdownItems?.map((dropdownItem, index) => {
                                    const serviceIcons = [
                                      <Building2 className="h-3.5 w-3.5" />,
                                      <Users className="h-3.5 w-3.5" />,
                                      <Calendar className="h-3.5 w-3.5" />,
                                      <Users className="h-3.5 w-3.5" />,
                                      <Hotel className="h-3.5 w-3.5" />,
                                      <FileText className="h-3.5 w-3.5" />,
                                      <Compass className="h-3.5 w-3.5" />,
                                      <MapPin className="h-3.5 w-3.5" />
                                    ];
                                    
                                    return (
                                      <button
                                        key={index}
                                        onClick={() => {
                                          const itemLink = typeof dropdownItem === 'string' ? item.id : dropdownItem.link;
                                          handleNavClick(itemLink);
                                          setDropdownOpen(null);
                                        }}
                                        className="flex items-center gap-2.5 text-left px-3 py-2.5 text-xs text-gray-600 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-blue-50 hover:text-[#16A5A5] rounded-lg transition-all duration-200 border border-gray-100 hover:border-[#16A5A5]/30"
                                      >
                                        <span className="text-[#16A5A5]">{serviceIcons[index]}</span>
                                        <span>{typeof dropdownItem === 'string' ? dropdownItem : dropdownItem.label}</span>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            ) : item.id === 'fleet' ? (
                              // Grid Menu for Fleet - Similar to Services
                              <div className="py-5 px-6">
                                <div className="grid grid-cols-5 gap-3">
                                  {item.dropdownItems?.map((dropdownItem, index) => {
                                    const fleetIcons = [
                                      <Car className="h-3.5 w-3.5" />,
                                      <Car className="h-3.5 w-3.5" />,
                                      <Bus className="h-3.5 w-3.5" />,
                                      <Bus className="h-3.5 w-3.5" />,
                                      <Bus className="h-3.5 w-3.5" />
                                    ];
                                    
                                    return (
                                      <button
                                        key={index}
                                        onClick={() => {
                                          const itemLink = typeof dropdownItem === 'string' ? item.id : dropdownItem.link;
                                          handleNavClick(itemLink);
                                          setDropdownOpen(null);
                                        }}
                                        className="flex items-center gap-2.5 text-left px-3 py-2.5 text-xs text-gray-600 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-blue-50 hover:text-[#16A5A5] rounded-lg transition-all duration-200 border border-gray-100 hover:border-[#16A5A5]/30"
                                      >
                                        <span className="text-[#16A5A5]">{fleetIcons[index]}</span>
                                        <span>{typeof dropdownItem === 'string' ? dropdownItem : dropdownItem.label}</span>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            ) : (
                              // Regular dropdown for other items
                              <div className="py-2 px-2">
                                {item.dropdownItems?.map((dropdownItem, index) => {
                                  const itemLabel = typeof dropdownItem === 'string' ? dropdownItem : dropdownItem.label;
                                  const itemLink = typeof dropdownItem === 'string' ? item.id : dropdownItem.link;
                                  
                                  return (
                                    <button
                                      key={index}
                                      onClick={() => {
                                        handleNavClick(itemLink);
                                        setDropdownOpen(null);
                                      }}
                                      className="block w-full text-left px-3 py-2 text-xs text-gray-600 hover:bg-gray-50 hover:text-primary rounded-md transition-colors duration-200"
                                    >
                                      {itemLabel}
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </nav>

            {/* Right Side - Search, Register, and Book Now Button */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Expandable Search */}
              <div className="relative">
                {searchExpanded ? (
                  <div className="flex items-center">
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      autoFocus
                      onBlur={() => {
                        if (!searchQuery) {
                          setTimeout(() => setSearchExpanded(false), 150);
                        }
                      }}
                      className="w-[200px] pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-full focus:outline-none focus:border-[#16A5A5] focus:ring-1 focus:ring-[#16A5A5] transition-all duration-300"
                    />
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  </div>
                ) : (
                  <button
                    onClick={() => setSearchExpanded(true)}
                    className="p-2 text-gray-600 hover:text-[#16A5A5] hover:bg-gray-100 rounded-full transition-all duration-200"
                    aria-label="Search"
                  >
                    <Search className="h-5 w-5" />
                  </button>
                )}
              </div>

              {/* Register Button with Dropdown */}
              <div 
                className="relative"
                onMouseEnter={handleRegisterMouseEnter}
                onMouseLeave={handleRegisterMouseLeave}
              >
                <Button
                  className="bg-[#16A5A5] hover:bg-[#138888] text-white px-6 py-2 rounded-full transition-colors duration-200 flex items-center gap-1 font-light"
                >
                  Register
                  <ChevronDown className="h-4 w-4" />
                </Button>
                
                {/* Register Dropdown */}
                {registerDropdownOpen && (
                  <div className="absolute top-full right-0 mt-2 w-56 bg-white border border-gray-200 shadow-xl rounded-lg py-2 z-50">
                    <button
                      onClick={() => {
                        // Handle Register as Driver
                        setRegisterDropdownOpen(false);
                        setDriverFormOpen(true);
                      }}
                      className="block w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#16A5A5] transition-colors duration-200"
                    >
                      Register as Driver
                    </button>
                    <button
                      onClick={() => {
                        // Handle Register as Partner
                        setRegisterDropdownOpen(false);
                        setPartnerFormOpen(true);
                      }}
                      className="block w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#16A5A5] transition-colors duration-200"
                    >
                      Register as Partner
                    </button>
                  </div>
                )}
              </div>

              {/* Book Now Button */}
              <Button
                onClick={onBookNow}
                className="bg-[#dc2626] hover:bg-[#b91c1c] text-white px-6 py-2 rounded-full transition-colors duration-200 font-light"
              >
                Book Now
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-gray-700 hover:text-primary transition-colors duration-200"
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={closeMobileMenu} />
      )}

      {/* Mobile Navigation Menu */}
      <div className={`fixed top-0 right-0 h-full w-80 max-w-full bg-white shadow-xl transform transition-transform duration-300 z-50 lg:hidden ${
        mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Mobile Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <img 
              src={logoImage} 
              alt="Travel Karmaa Logo" 
              className="h-8 w-auto"
            />
            <button
              onClick={closeMobileMenu}
              className="p-2 text-gray-500 hover:text-gray-700"
              aria-label="Close mobile menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Mobile Search */}
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-full focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>

          {/* Mobile Navigation Links */}
          <nav className="flex-1 overflow-y-auto py-4">
            {navItems.map((item) => (
              <div key={item.id} className="border-b border-gray-100">
                <button
                  onClick={() => {
                    if (item.hasDropdown) {
                      setDropdownOpen(dropdownOpen === item.id ? null : item.id);
                    } else {
                      handleNavClick(item.id);
                    }
                  }}
                  className={`flex items-center justify-between w-full px-4 py-3 text-left transition-colors duration-200 ${
                    activeSection === item.id
                      ? 'text-primary bg-primary/5'
                      : 'text-gray-700 hover:text-primary hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                  {item.hasDropdown && (
                    <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${
                      dropdownOpen === item.id ? 'rotate-180' : ''
                    }`} />
                  )}
                </button>
                
                {/* Mobile Dropdown */}
                {item.hasDropdown && dropdownOpen === item.id && (
                  <div className="bg-gray-50">
                    {item.dropdownItems?.map((dropdownItem, index) => {
                      const itemLabel = typeof dropdownItem === 'string' ? dropdownItem : dropdownItem.label;
                      const itemLink = typeof dropdownItem === 'string' ? item.id : dropdownItem.link;
                      const hasSubmenu = typeof dropdownItem !== 'string' && dropdownItem.hasSubmenu;
                      
                      return (
                        <div key={index}>
                          <button
                            onClick={() => {
                              if (hasSubmenu) {
                                setSubmenuOpen(submenuOpen === itemLabel ? null : itemLabel);
                              } else {
                                handleNavClick(itemLink);
                              }
                            }}
                            className="flex items-center justify-between w-full text-left px-8 py-2 text-sm text-gray-600 hover:text-primary hover:bg-white transition-colors duration-200"
                          >
                            {itemLabel}
                            {hasSubmenu && (
                              <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${
                                submenuOpen === itemLabel ? 'rotate-180' : ''
                              }`} />
                            )}
                          </button>
                          
                          {/* Mobile Submenu */}
                          {hasSubmenu && submenuOpen === itemLabel && (
                            <div className="bg-gray-100">
                              {typeof dropdownItem !== 'string' && dropdownItem.submenuItems?.map((submenuItem: any, subIndex: number) => (
                                <button
                                  key={subIndex}
                                  onClick={() => handleNavClick(submenuItem.link)}
                                  className="block w-full text-left px-12 py-2 text-xs text-gray-600 hover:text-primary hover:bg-white transition-colors duration-200"
                                >
                                  {submenuItem.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile CTA */}
          <div className="p-4 border-t border-gray-200">
            <Button 
              className="w-full bg-[#dc2626] hover:bg-[#b91c1c] text-white py-3"
              onClick={() => {
                onBookNow();
                closeMobileMenu();
              }}
            >
              Book Now
            </Button>
          </div>
        </div>
      </div>

      {/* Driver Registration Form */}
      <DriverRegistrationForm 
        isOpen={driverFormOpen} 
        onClose={() => setDriverFormOpen(false)} 
      />

      {/* Partner Registration Form */}
      <PartnerRegistrationForm 
        isOpen={partnerFormOpen} 
        onClose={() => setPartnerFormOpen(false)} 
      />
    </header>
  );
}