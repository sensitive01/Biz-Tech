import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  Building2, Package, Wrench, Boxes, FileText, CheckCircle2, 
  ArrowRight, ArrowLeft, QrCode, CreditCard, ShieldCheck, 
  Upload, Check, AlertCircle, Loader2, Sparkles, RefreshCw, X, Menu, Copy,
  Plus, Trash2, Send, Clock, AlertTriangle, Eye, Landmark
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import ThemeToggle from '../components/ThemeToggle';

// Group 1: Businesses that Sell Only Products Categories (9 Multi-select Categories)
const PRODUCT_CATEGORIES = [
  { id: 'general_retail_grocery', label: 'General Retail & Grocery', desc: 'Grocery & kirana stores, supermarkets, hypermarkets & general retail outlets' },
  { id: 'food_beverage', label: 'Food & Beverage Products', desc: 'Packaged foods, beverages, bakery, dairy, agro & culinary goods' },
  { id: 'clothing_fashion', label: 'Clothing, Fashion & Accessories', desc: 'Apparel, textiles, ethnic wear, footwear, bags, eyewear & fashion accessories' },
  { id: 'electronics_electrical', label: 'Electronics & Electrical Products', desc: 'Mobiles, computers, consumer electronics, electrical goods & appliances' },
  { id: 'jewellery_luxury', label: 'Jewellery, Watches & Luxury Goods', desc: 'Gold & diamond jewellery, silver, watches, designer goods & fragrances' },
  { id: 'home_furniture', label: 'Home, Furniture & Household Products', desc: 'Furniture, home decor, kitchenware, bedding, toys, books & household essentials' },
  { id: 'hardware_building', label: 'Hardware, Building Materials & Industrial Supplies', desc: 'Hardware, cement, steel, plumbing, paints, tools & industrial supplies' },
  { id: 'automobile_products', label: 'Automobile & Automotive Products', desc: 'Vehicles, automobile spare parts, tyres, batteries, oils & auto accessories' },
  { id: 'medical_wellness', label: 'Medical, Personal Care & Wellness Products', desc: 'Pharmacies, medical supplies, cosmetics, skincare, ayurveda & wellness products' }
];

// Group 2: Businesses that Provide Only Services Categories (9 Multi-select Categories)
const SERVICE_CATEGORIES = [
  { id: 'transport_logistics_srv', label: 'Transportation & Logistics Services', desc: 'Freight, cargo, courier, packers & movers, fleet & cab transport' },
  { id: 'travel_accommodation_srv', label: 'Travel & Accommodation Services', desc: 'Tour operators, travel agencies, hotels, PGs, homestays & vehicle rentals' },
  { id: 'prof_business_srv', label: 'Professional & Business Services', desc: 'Legal, consulting, HR, recruitment, branding, PR & event management' },
  { id: 'it_digital_srv', label: 'IT & Digital Services', desc: 'Software, web & app development, digital marketing, SEO, cloud & media design' },
  { id: 'financial_insurance_srv', label: 'Financial & Insurance Services', desc: 'Accounting, tax/GST, wealth advisory, insurance, loans & investment services' },
  { id: 'property_facility_srv', label: 'Property, Facility & Security Services', desc: 'Real estate, property management, security guards, housekeeping & architecture' },
  { id: 'repair_maint_srv', label: 'Repair, Maintenance & Technical Services', desc: 'Auto garages, appliance/AC repair, IT hardware, electrical, plumbing & industrial' },
  { id: 'personal_wellness_srv', label: 'Personal Care, Wellness & Lifestyle Services', desc: 'Salons, spas, gyms, yoga, laundry, photography, tailoring & pet care' },
  { id: 'env_rental_other_srv', label: 'Environmental, Rental & Other Services', desc: 'Waste & recycling, water treatment, equipment/event rentals & specialized services' }
];

// Group 3: Businesses that Sell Products & Provide Services Categories (9 Multi-select Categories)
const BOTH_CATEGORIES = [
  { id: 'food_beverage_both', label: 'Food & Beverage Businesses', desc: 'Restaurants, hotels, cafes, bakeries with dining, cloud kitchens & catering' },
  { id: 'automobile_both', label: 'Automobile & Automotive Businesses', desc: 'Dealerships with workshops, spare parts, tyre/battery fitting & car detailing' },
  { id: 'electronics_it_both', label: 'Electronics, Electrical & IT Businesses', desc: 'Mobiles, laptops, appliances, CCTV, solar & IT sales with repair/AMC' },
  { id: 'clothing_fashion_both', label: 'Clothing, Textile & Fashion Businesses', desc: 'Boutiques, custom tailoring, saree alterations, footwear repair & uniforms' },
  { id: 'jewellery_luxury_both', label: 'Jewellery, Watches & Luxury Goods Businesses', desc: 'Jewellery sales & repair, watch servicing, optical testing & custom luxury gifts' },
  { id: 'home_furniture_both', label: 'Home, Furniture & Household Businesses', desc: 'Furniture with assembly, modular kitchens, decor & interior execution' },
  { id: 'hardware_construction_both', label: 'Hardware, Building Materials & Construction Businesses', desc: 'Building materials, cement, tiles, plumbing, paints & glass with fitting/contracting' },
  { id: 'real_estate_property_both', label: 'Real Estate & Property Businesses', desc: 'Property developers, builders, prefab structures & turnkey furnished spaces' },
  { id: 'specialised_equipment_both', label: 'Specialised Equipment & Machinery Businesses', desc: 'Industrial, agricultural, medical, construction & commercial equipment sales & AMC' }
];

// Group 4: Institutions & Organisations Categories (9 Multi-select Categories)
const INSTITUTION_CATEGORIES = [
  { id: 'education_training_inst', label: 'Education & Training Institutions', desc: 'Schools, colleges, universities, coaching institutes & skill centers' },
  { id: 'healthcare_medical_inst', label: 'Healthcare & Medical Institutions', desc: 'Hospitals, clinics, diagnostic labs, nursing homes & wellness trusts' },
  { id: 'government_public_inst', label: 'Government & Public Institutions', desc: 'Government departments, municipal bodies, PSUs, civic boards & public agencies' },
  { id: 'religious_spiritual_org', label: 'Religious & Spiritual Organisations', desc: 'Temples, churches, mosques, gurudwaras, ashrams & spiritual trusts' },
  { id: 'ngo_welfare_org', label: 'NGOs, Charitable & Social Welfare Organisations', desc: 'Non-profits, charitable trusts, foundations, old age homes & welfare societies' },
  { id: 'media_broadcasting_org', label: 'Media, Broadcasting & Digital Content Organisations', desc: 'TV channels, radio stations, news agencies, digital media & publishers' },
  { id: 'entertainment_cultural_org', label: 'Entertainment, Cultural & Event Organisations', desc: 'Film & music studios, OTT houses, theatre groups, cultural & event bodies' },
  { id: 'clubs_membership_org', label: 'Clubs, Associations & Membership Organisations', desc: 'Sports clubs, trade & business associations, RWAs, alumni & cooperatives' },
  { id: 'research_science_inst', label: 'Research, Science & Specialised Institutions', desc: 'Scientific labs, technology & biotech institutes, incubators & think tanks' }
];

// Business Categories (Default / Other groups)
const BUSINESS_CATEGORIES = [
  { id: 'manufacturing', label: 'Manufacturing', desc: 'Factories, production units, assembly, custom fabrication' },
  { id: 'distributor', label: 'Distributor / Wholesaler', desc: 'Stockists, bulk supply chain, B2B wholesale dealers' },
  { id: 'retail', label: 'Retail Storefront', desc: 'Shops, supermarkets, boutiques, showrooms, commercial outlets' },
  { id: 'others', label: 'Others (Specify)', desc: 'Custom business model or specialized industry' }
];

// Dynamic Sub-Categories mapped to Business Categories
const CATEGORY_SUBCATEGORIES_MAP = {
  // 1. Group 1: Businesses that Sell Only Products Categories
  'general retail and grocery': [
    'Grocery & Kirana Stores',
    'Supermarkets',
    'Hypermarkets',
    'Mini Marts',
    'Departmental Stores',
    'Convenience Stores',
    'General Stores',
    'Variety Stores',
    'Multi-Brand Retail Stores',
    'Franchise Retail Stores',
    'Online Product Retail Stores',
    'Wholesale & Bulk Trading Stores'
  ],
  'food and beverage products': [
    'Packaged Food Stores',
    'Fruits & Vegetables Stores',
    'Meat & Fish Stores',
    'Dairy Products Stores',
    'Bakery Product Stores',
    'Sweets & Snacks Stores',
    'Frozen Food Stores',
    'Organic Food Stores',
    'Beverage & Soft Drink Stores',
    'Bottled Water Stores'
  ],
  'clothing fashion and accessories': [
    'Clothing & Garment Stores',
    "Men's & Women's Wear Stores",
    'Kids & Baby Wear Stores',
    'Textile & Fabric Stores',
    'Saree & Ethnic Wear Stores',
    'Footwear Stores',
    'Bags & Luggage Stores',
    'Fashion Accessories Stores',
    'Tailoring Material Stores',
    'Eyewear & Sunglasses Stores'
  ],
  'electronics and electrical products': [
    'Mobile Phone Stores',
    'Computer & Laptop Stores',
    'Consumer Electronics Stores',
    'Electrical Goods Stores',
    'Home Appliance Stores',
    'Television & Audio Equipment Stores',
    'Lighting & LED Stores',
    'CCTV & Security Equipment Stores',
    'Electronic Components Stores',
    'Solar Equipment Stores'
  ],
  'jewellery watches and luxury goods': [
    'Gold & Diamond Jewellery Stores',
    'Silver & Gemstone Stores',
    'Imitation & Fashion Jewellery Stores',
    'Watch & Timepiece Stores',
    'Luxury Gift & Collectibles Stores',
    'Designer Accessories & Leather Goods',
    'Perfumes & Luxury Fragrances'
  ],
  'home furniture and household products': [
    'Furniture Stores',
    'Home Decor Stores',
    'Kitchenware & Utensils Stores',
    'Household Goods Stores',
    'Mattress & Bedding Stores',
    'Plastic & Cleaning Product Stores',
    'Gift & Novelty Stores',
    'Toys & Games Stores',
    'Sports Goods Stores',
    'Stationery & Book Stores',
    'Musical Instrument Stores',
    'Pet Product Stores'
  ],
  'hardware building materials and industrial supplies': [
    'Hardware & Fastener Stores',
    'Building Material Suppliers',
    'Cement & Steel Suppliers',
    'Plumbing & Sanitaryware Stores',
    'Paint & Coating Material Suppliers',
    'Construction Electrical Material Suppliers',
    'Tiles & Flooring Stores',
    'Industrial Machinery & Tools Suppliers',
    'Safety Equipment Suppliers',
    'Packaging Material Suppliers',
    'Industrial Raw Material Suppliers',
    'Agricultural Equipment Suppliers'
  ],
  'automobile and automotive products': [
    'Two-Wheeler Dealers',
    'Four-Wheeler Dealers',
    'Commercial & Electric Vehicle Dealers',
    'Used Vehicle Dealers',
    'Automobile Spare Parts Stores',
    'Tyre & Battery Stores',
    'Automobile Accessories Stores',
    'Auto Electrical Parts Stores',
    'Automobile Lubricants & Oil Stores'
  ],
  'medical personal care and wellness products': [
    'Pharmacy & Medical Stores',
    'Surgical & Medical Equipment Stores',
    'Cosmetics & Beauty Product Stores',
    'Skincare & Haircare Stores',
    'Ayurvedic & Herbal Product Stores',
    'Health Supplements & Nutrition Stores',
    'Baby Care & Hygiene Product Stores',
    'Optical & Hearing Aid Product Stores'
  ],

  // Legacy Group 1 Keys (retained for backward-compatible lookup of existing tenants)
  'retail and general trading': [
    'Grocery & Kirana Stores', 'General Stores', 'Convenience Stores', 'Mini Marts',
    'Supermarkets', 'Hypermarkets', 'Departmental Stores', 'Variety Stores',
    'Multi-Brand Retail Stores', 'Franchise Retail Stores', 'Online Product Retail Stores'
  ],
  'wholesale and distribution': [
    'General Wholesale Traders', 'FMCG Wholesalers', 'Product Distributors',
    'Stockists & Dealers', 'Super Stockists', 'B2B Product Suppliers',
    'Import Businesses', 'Export Businesses', 'Import & Export Trading Businesses'
  ],
  'clothing fashion and lifestyle': [
    'Clothing & Garment Stores', 'Textile & Fabric Stores', 'Saree Stores',
    'Footwear Stores', 'Jewellery Stores', 'Imitation Jewellery Stores', 'Watch Stores',
    'Cosmetics & Beauty Product Stores', 'Bags & Luggage Stores', 'Fashion Accessories Stores', 'Tailoring Material Stores'
  ],
  'electronics electrical and appliances': [
    'Mobile Phone Stores', 'Computer & Laptop Stores', 'Consumer Electronics Stores',
    'Electrical Goods Stores', 'Home Appliance Stores', 'Television & Audio Equipment Stores',
    'Lighting & LED Stores', 'CCTV & Security Equipment Stores', 'Electronic Components Stores', 'Solar Equipment Stores'
  ],
  'home furniture and consumer goods': [
    'Furniture Stores', 'Home Decor Stores', 'Kitchenware Stores', 'Household Goods Stores',
    'Mattress & Bedding Stores', 'Gift & Novelty Stores', 'Toys & Games Stores',
    'Sports Goods Stores', 'Stationery & Book Stores', 'Musical Instrument Stores', 'Pet Product Stores'
  ],
  'automobile and spare parts': [
    'Two-Wheeler Dealers', 'Four-Wheeler Dealers', 'Commercial Vehicle Dealers',
    'Electric Vehicle Dealers', 'Used Vehicle Dealers', 'Automobile Spare Parts Stores',
    'Tyre & Battery Stores', 'Automobile Accessories Stores', 'Auto Electrical Parts Stores', 'Automobile Lubricants & Oil Stores'
  ],
  'manufacturing and production': [
    'Food Processing Units', 'Bakery & Confectionery Manufacturers', 'Dairy Product Manufacturers',
    'Beverage Manufacturers', 'Textile & Garment Manufacturers', 'Furniture Manufacturers',
    'Plastic Product Manufacturers', 'Paper Product Manufacturers', 'Packaging Material Manufacturers',
    'Chemical Product Manufacturers', 'Pharmaceutical Manufacturers', 'Electronics Manufacturers',
    'Metal Product Manufacturers', 'Machinery Manufacturers', 'Automobile Parts Manufacturers',
    'Printing & Printed Product Manufacturers', 'Building Material Manufacturers'
  ],
  'industrial construction and specialized supplies': [
    'Building Material Suppliers', 'Cement & Steel Suppliers', 'Plumbing Material Suppliers',
    'Construction Electrical Material Suppliers', 'Industrial Machinery Suppliers', 'Tools & Equipment Suppliers',
    'Safety Equipment Suppliers', 'Medical Equipment Suppliers', 'Office Supplies Suppliers',
    'Packaging Material Suppliers', 'Industrial Raw Material Suppliers', 'Agricultural Equipment Suppliers',
    'Paint & Coating Material Suppliers', 'Laboratory Equipment Suppliers', 'Hotel & Restaurant Equipment Suppliers'
  ],

  // 2. Group 3: Businesses that Sell Products & Provide Services Categories
  'food and beverage businesses': [
    'Restaurants & Dining',
    'Hotels & Resorts',
    'Cafes & Coffee Shops',
    'Bakeries with Food Service',
    'Sweet Shops with Catering',
    'Fast Food Outlets',
    'Juice & Beverage Shops',
    'Ice Cream Parlours',
    'Food Trucks',
    'Cloud Kitchens',
    'Catering & Food Supply Businesses'
  ],
  'automobile and automotive businesses': [
    'Automobile Dealerships with Service Centres',
    'Two-Wheeler Sales & Service Centres',
    'Four-Wheeler Sales & Service Centres',
    'Electric Vehicle Sales & Service Centres',
    'Used Vehicle Sales & Service Businesses',
    'Tyre Sales & Fitting Centres',
    'Battery Sales & Service Centres',
    'Automobile Accessories & Installation Centres',
    'Car Detailing & Product Studios'
  ],
  'electronics electrical and it businesses': [
    'Mobile Sales & Repair Stores',
    'Computer & Laptop Sales & Repair Stores',
    'Electronics Sales & Service Stores',
    'Home Appliance Sales & Repair Centres',
    'CCTV Sales & Installation Businesses',
    'Solar Equipment Sales & Installation Businesses',
    'Electrical Goods Sales & Contracting',
    'IT Hardware Sales & Networking Support'
  ],
  'clothing textile and fashion businesses': [
    'Tailoring & Custom Stitching Boutiques',
    'Saree & Ethnic Wear with Alteration',
    'Bridal & Designer Studios',
    'Clothing Stores with Custom Printing',
    'Footwear Stores with Repair Services',
    'Textile & Drapery with Curtain Installation',
    'Uniform Manufacturing & Supply'
  ],
  'jewellery watches and luxury goods businesses': [
    'Jewellery Stores with Repair & Polishing',
    'Watch Stores with Repair & Servicing',
    'Gold & Silver Assaying with Retail',
    'Custom Jewellery Design & Manufacturing',
    'Luxury Leather & Bag Repair with Sales',
    'Optical & Eyewear with Eye Testing',
    'Perfume & Custom Gift Studios'
  ],
  'home furniture and household businesses': [
    'Furniture Sales with Assembly & Installation',
    'Modular Kitchen Sales & Installation',
    'Home Decor & Interior Execution',
    'Mattress & Upholstery with Custom Fitting',
    'Kitchenware & Appliance Servicing',
    'Curtain, Blinds & Flooring Installation'
  ],
  'hardware building materials and construction businesses': [
    'Building Material Sales & Contracting',
    'Cement & Steel Supply with Civil Works',
    'Tiles & Sanitaryware Sales with Fitting',
    'Paint Sales with Painting Services',
    'Plumbing Material Sales with Plumbing Works',
    'Doors, Windows & Glass Fabrication & Fitting',
    'Hardware Sales with Fabrication Works'
  ],
  'real estate and property businesses': [
    'Property Developers & Builders',
    'Real Estate Agencies with Property Management',
    'Land & Plot Promoters',
    'Commercial Space Leasing & Fit-Out',
    'Prefab & Modular Building Sales & Setup',
    'Interior Turnkey & Furnished Property Solutions'
  ],
  'specialised equipment and machinery businesses': [
    'Industrial Machinery Sales & Maintenance',
    'Agricultural Equipment Sales & Repair',
    'Medical & Lab Equipment Sales & Servicing',
    'Construction Equipment Sales & Rental',
    'Office & Printing Equipment Sales & AMC',
    'Commercial Kitchen Equipment Sales & Service',
    'Power Generator & Pump Sales & Service'
  ],

  // Legacy Group 3 Keys (retained for backward-compatible lookup of existing tenants)
  'food and hospitality business': [
    'Restaurants', 'Hotels', 'Cafes & Coffee Shops', 'Bakeries with Food Service',
    'Sweet Shops with Catering', 'Fast Food Outlets', 'Juice & Beverage Shops',
    'Ice Cream Parlours', 'Food Trucks', 'Cloud Kitchens', 'Catering & Food Supply Businesses'
  ],
  'food and hospitality businesses': [
    'Restaurants', 'Hotels', 'Cafes & Coffee Shops', 'Bakeries with Food Service',
    'Sweet Shops with Catering', 'Fast Food Outlets', 'Juice & Beverage Shops',
    'Ice Cream Parlours', 'Food Trucks', 'Cloud Kitchens', 'Catering & Food Supply Businesses'
  ],
  'automobile sales and service business': [
    'Automobile Dealerships with Service Centres', 'Two-Wheeler Sales & Service Centres',
    'Four-Wheeler Sales & Service Centres', 'Electric Vehicle Sales & Service Centres',
    'Used Vehicle Sales & Service Businesses', 'Tyre Sales & Fitting Centres',
    'Battery Sales & Service Centres', 'Automobile Accessories & Installation Centres'
  ],
  'automobile sales and service businesses': [
    'Automobile Dealerships with Service Centres', 'Two-Wheeler Sales & Service Centres',
    'Four-Wheeler Sales & Service Centres', 'Electric Vehicle Sales & Service Centres',
    'Used Vehicle Sales & Service Businesses', 'Tyre Sales & Fitting Centres',
    'Battery Sales & Service Centres', 'Automobile Accessories & Installation Centres'
  ],
  'electronics sales and service business': [
    'Mobile Sales & Repair Stores', 'Computer Sales & Repair Stores', 'Laptop Sales & Repair Stores',
    'Electronics Sales & Repair Stores', 'Home Appliance Sales & Repair Stores',
    'CCTV Sales & Installation Businesses', 'Solar Equipment Sales & Installation Businesses',
    'Electrical Goods Sales & Installation Businesses'
  ],
  'electronics sales and service businesses': [
    'Mobile Sales & Repair Stores', 'Computer Sales & Repair Stores', 'Laptop Sales & Repair Stores',
    'Electronics Sales & Repair Stores', 'Home Appliance Sales & Repair Stores',
    'CCTV Sales & Installation Businesses', 'Solar Equipment Sales & Installation Businesses',
    'Electrical Goods Sales & Installation Businesses'
  ],
  'beauty fashion and lifestyle business': [
    'Beauty Salons with Product Sales', 'Cosmetics Stores with Beauty Services',
    'Bridal Makeup & Product Businesses', 'Jewellery Stores with Repair Services',
    'Optical Stores with Eye Testing', 'Tailoring & Fabric Stores',
    'Boutique Stores with Custom Stitching', 'Footwear Stores with Repair Services'
  ],
  'beauty fashion and lifestyle businesses': [
    'Beauty Salons with Product Sales', 'Cosmetics Stores with Beauty Services',
    'Bridal Makeup & Product Businesses', 'Jewellery Stores with Repair Services',
    'Optical Stores with Eye Testing', 'Tailoring & Fabric Stores',
    'Boutique Stores with Custom Stitching', 'Footwear Stores with Repair Services'
  ],
  'healthcare retail and service business': [
    'Medical Stores with Healthcare Services', 'Pharmacy & Consultation Centres',
    'Optical Stores with Eye Testing', 'Medical Equipment Sales & Rental Businesses',
    'Surgical Product Sales & Support Businesses', 'Healthcare Product Stores with Related Services'
  ],
  'healthcare retail and service businesses': [
    'Medical Stores with Healthcare Services', 'Pharmacy & Consultation Centres',
    'Optical Stores with Eye Testing', 'Medical Equipment Sales & Rental Businesses',
    'Surgical Product Sales & Support Businesses', 'Healthcare Product Stores with Related Services'
  ],
  'agriculture and farming business': [
    'Seed & Fertiliser Stores with Farm Advisory', 'Pesticide Stores with Crop Advisory',
    'Agricultural Equipment Sales & Rental', 'Tractor Sales & Service Centres',
    'Dairy Farming & Milk Product Businesses', 'Poultry Farming & Product Businesses',
    'Nursery & Plant Sales with Landscaping', 'Irrigation Equipment Sales & Installation'
  ],
  'agriculture and farming businesses': [
    'Seed & Fertiliser Stores with Farm Advisory', 'Pesticide Stores with Crop Advisory',
    'Agricultural Equipment Sales & Rental', 'Tractor Sales & Service Centres',
    'Dairy Farming & Milk Product Businesses', 'Poultry Farming & Product Businesses',
    'Nursery & Plant Sales with Landscaping', 'Irrigation Equipment Sales & Installation'
  ],
  'construction and building business': [
    'Building Material Sales & Installation', 'Cement & Steel Sales with Construction Services',
    'Tiles & Sanitaryware Sales with Fitting', 'Furniture Sales with Installation',
    'Modular Kitchen Sales & Installation', 'Paint Sales with Painting Services',
    'Solar Products Sales & Installation', 'Doors & Windows Sales with Installation'
  ],
  'construction and building businesses': [
    'Building Material Sales & Installation', 'Cement & Steel Sales with Construction Services',
    'Tiles & Sanitaryware Sales with Fitting', 'Furniture Sales with Installation',
    'Modular Kitchen Sales & Installation', 'Paint Sales with Painting Services',
    'Solar Products Sales & Installation', 'Doors & Windows Sales with Installation'
  ],
  'education and training business': [
    'Bookstores with Learning Services', 'Computer Sales with Training Services',
    'Musical Instrument Sales with Music Classes', 'Sports Goods Sales with Coaching',
    'Art Material Stores with Art Classes', 'Educational Product Sales with Training',
    'Online Learning Product & Service Businesses'
  ],
  'education and training businesses': [
    'Bookstores with Learning Services', 'Computer Sales with Training Services',
    'Musical Instrument Sales with Music Classes', 'Sports Goods Sales with Coaching',
    'Art Material Stores with Art Classes', 'Educational Product Sales with Training',
    'Online Learning Product & Service Businesses'
  ],
  'rental trading and business support': [
    'Machinery Sales & Rental', 'Equipment Sales & Rental', 'Furniture Sales & Rental',
    'Event Equipment Sales & Rental', 'Construction Equipment Sales & Rental',
    'Vehicle Sales & Rental', 'Office Equipment Sales & Maintenance', 'Packaging Supply & Customisation Businesses'
  ],
  'rental trading and business support businesses': [
    'Machinery Sales & Rental', 'Equipment Sales & Rental', 'Furniture Sales & Rental',
    'Event Equipment Sales & Rental', 'Construction Equipment Sales & Rental',
    'Vehicle Sales & Rental', 'Office Equipment Sales & Maintenance', 'Packaging Supply & Customisation Businesses'
  ],

  // 3. Group 2: Businesses that Provide Only Services Categories
  'transportation and logistics services': [
    'Freight & Cargo Transport',
    'Logistics & Supply Chain Services',
    'Courier & Parcel Delivery',
    'Packers & Movers',
    'Fleet Management & Transport Contractors',
    'Cab & Taxi Services',
    'Auto & Two-Wheeler Transport',
    'Vehicle Towing & Roadside Assistance',
    'Cold Chain & Warehouse Logistics',
    'Driving Schools'
  ],
  'travel and accommodation services': [
    'Travel & Tour Operators',
    'Travel Agencies & Ticketing',
    'Hotels & Resorts',
    'Homestays',
    'Hostels & PGs',
    'Vacation Rentals & Serviced Apartments',
    'Vehicle & Self-Drive Rentals',
    'Event & Hospitality Services',
    'Pilgrimage & Holiday Packages',
    'Visa & Passport Assistance'
  ],
  'professional and business services': [
    'Business & Management Consultancy',
    'Legal Consultancy & Law Firms',
    'Accounting & Bookkeeping',
    'Auditing & Tax Advisory',
    'Company Registration & Compliance',
    'HR & Recruitment Agencies',
    'Marketing & Advertising Agencies',
    'Public Relations & Branding',
    'Event Management & Wedding Planners',
    'Market Research & BPO Services'
  ],
  'it and digital services': [
    'Software & App Development',
    'Website Design & Development',
    'Digital Marketing & SEO Services',
    'Social Media Management',
    'Cloud Computing & DevOps',
    'Cybersecurity Services',
    'IT Support & Networking',
    'UI/UX Design & Graphic Design',
    'Video Editing & Media Production',
    'Software Testing & QA Services'
  ],
  'financial and insurance services': [
    'Financial Planning & Wealth Advisory',
    'Insurance Agencies & Brokers',
    'Loan & Mortgage Consultancy',
    'Mutual Fund & Investment Advisory',
    'Chartered Accountant & GST Services',
    'Payroll & Billing Services',
    'Credit & Debt Advisory',
    'Microfinance & Payment Services',
    'Stock & Commodity Broking Services'
  ],
  'property facility and security services': [
    'Real Estate & Property Consultancy',
    'Property Management Services',
    'Security Guard & Surveillance Services',
    'Housekeeping & Facility Management',
    'Architecture & Interior Design',
    'Civil & Building Contracting',
    'Property Valuation & Surveying',
    'Pest Control Services',
    'Landscaping & Gardening Services'
  ],
  'repair maintenance and technical services': [
    'Automobile Service & Repair Garages',
    'Appliance & AC Repair Services',
    'Computer & Mobile Repair Services',
    'Electrical & Plumbing Maintenance',
    'Carpentry & Painting Services',
    'Machinery & Industrial Maintenance',
    'CCTV & Solar System Maintenance',
    'Welding & Fabrication Services',
    'Lift & Elevator Maintenance'
  ],
  'personal care wellness and lifestyle services': [
    'Beauty Parlours & Hair Salons',
    'Spa & Massage Centres',
    'Fitness Gyms & Yoga Studios',
    'Personal Training & Nutrition Coaching',
    'Bridal Makeup & Styling Services',
    'Laundry & Dry Cleaning Services',
    'Photography & Videography Studios',
    'Pet Grooming & Care Services',
    'Tailoring & Alteration Services'
  ],
  'environmental rental and other services': [
    'Waste Management & Recycling Services',
    'Water Treatment & Sanitation Services',
    'Solar & Renewable Energy Services',
    'Equipment & Machinery Rental',
    'Event Tent & Audio-Visual Rental',
    'Furniture & Appliance Rental',
    'Home & Office Cleaning Services',
    'Custom & Miscellaneous Services'
  ],

  // Legacy Group 2 Keys (retained for backward-compatible lookup of existing tenants)
  'professional and business service': [
    'Business Consultancy', 'Management Consultancy', 'Financial Consultancy', 'Tax Consultancy',
    'Accounting & Bookkeeping', 'Chartered Accountant Services', 'Legal Consultancy', 'Advocates & Law Firms',
    'Company Registration Services', 'HR Consultancy', 'Recruitment & Placement Agencies', 'Market Research Agencies'
  ],
  'it and technology service': [
    'Software Development', 'Website Development', 'Mobile App Development', 'IT Support & Maintenance',
    'Computer Repair Services', 'Networking & Server Support', 'Cloud Computing Services',
    'Cybersecurity Services', 'Data Entry Services', 'IT Consultancy', 'Software Testing Services', 'UI/UX Design Agencies'
  ],
  'it and technology services': [
    'Software Development', 'Website Development', 'Mobile App Development', 'IT Support & Maintenance',
    'Computer Repair Services', 'Networking & Server Support', 'Cloud Computing Services',
    'Cybersecurity Services', 'Data Entry Services', 'IT Consultancy', 'Software Testing Services', 'UI/UX Design Agencies'
  ],
  'creative design and media service': [
    'Graphic Design Agencies', 'Logo Design Services', 'Video Editing Services', 'Animation Studios',
    'Photography Studios', 'Videography Services', 'Audio Recording Studios', 'Content Writing Services',
    'Copywriting Services', 'Printing Design Services', 'Interior Design Services'
  ],
  'creative design and media services': [
    'Graphic Design Agencies', 'Logo Design Services', 'Video Editing Services', 'Animation Studios',
    'Photography Studios', 'Videography Services', 'Audio Recording Studios', 'Content Writing Services',
    'Copywriting Services', 'Printing Design Services', 'Interior Design Services'
  ],
  'marketing advertising and promotion service': [
    'Digital Marketing Agencies', 'Advertising Agencies', 'Branding & Marketing Consultancy',
    'Social Media Management', 'SEO Services', 'Google Ads Management', 'Facebook & Instagram Ads Services',
    'Influencer Marketing Agencies', 'Lead Generation Agencies', 'Public Relations Agencies'
  ],
  'marketing advertising and promotion services': [
    'Digital Marketing Agencies', 'Advertising Agencies', 'Branding & Marketing Consultancy',
    'Social Media Management', 'SEO Services', 'Google Ads Management', 'Facebook & Instagram Ads Services',
    'Influencer Marketing Agencies', 'Lead Generation Agencies', 'Public Relations Agencies'
  ],
  'home and personal service': [
    'Electrician Services', 'Plumbing Services', 'Carpentry Services', 'Painting Services',
    'Home Cleaning Services', 'Pest Control Services', 'Appliance Repair Services', 'AC Repair & Maintenance',
    'Laundry Services', 'Dry Cleaning Services', 'Beauty Parlours', 'Salons & Spa Services', 'Makeup Artists', 'Home Maintenance Services'
  ],
  'home and personal services': [
    'Electrician Services', 'Plumbing Services', 'Carpentry Services', 'Painting Services',
    'Home Cleaning Services', 'Pest Control Services', 'Appliance Repair Services', 'AC Repair & Maintenance',
    'Laundry Services', 'Dry Cleaning Services', 'Beauty Parlours', 'Salons & Spa Services', 'Makeup Artists', 'Home Maintenance Services'
  ],
  'construction architecture and property service': [
    'Civil Contractors', 'Building Contractors', 'Electrical Contractors', 'Plumbing Contractors',
    'Interior Contractors', 'Architecture Firms', 'Structural Design Consultants', 'Surveying Services',
    'Property Management Services', 'Real Estate Consultancy', 'Property Valuation Services', 'Construction Project Management'
  ],
  'construction architecture and property services': [
    'Civil Contractors', 'Building Contractors', 'Electrical Contractors', 'Plumbing Contractors',
    'Interior Contractors', 'Architecture Firms', 'Structural Design Consultants', 'Surveying Services',
    'Property Management Services', 'Real Estate Consultancy', 'Property Valuation Services', 'Construction Project Management'
  ],
  'automobile and transport service': [
    'Automobile Service Centres', 'Vehicle Repair Garages', 'Two-Wheeler Repair Centres',
    'Car Wash & Detailing Centres', 'Vehicle Painting Services', 'Vehicle Towing Services',
    'Vehicle Rental Services', 'Taxi & Cab Services', 'Travel & Tour Operators', 'Driving Schools',
    'Logistics Services', 'Transport Contractors', 'Courier & Delivery Services'
  ],
  'automobile and transport services': [
    'Automobile Service Centres', 'Vehicle Repair Garages', 'Two-Wheeler Repair Centres',
    'Car Wash & Detailing Centres', 'Vehicle Painting Services', 'Vehicle Towing Services',
    'Vehicle Rental Services', 'Taxi & Cab Services', 'Travel & Tour Operators', 'Driving Schools',
    'Logistics Services', 'Transport Contractors', 'Courier & Delivery Services'
  ],
  'events and hospitality service': [
    'Event Management Companies', 'Wedding Planners', 'Catering Services', 'Decoration Services',
    'Event Photography Services', 'Event Videography Services', 'Sound & Lighting Services',
    'DJ Services', 'Tent & Event Setup Services', 'Travel Agencies', 'Hospitality Consultancy'
  ],
  'events and hospitality services': [
    'Event Management Companies', 'Wedding Planners', 'Catering Services', 'Decoration Services',
    'Event Photography Services', 'Event Videography Services', 'Sound & Lighting Services',
    'DJ Services', 'Tent & Event Setup Services', 'Travel Agencies', 'Hospitality Consultancy'
  ],
  'repair maintenance and technical service': [
    'Electrical Equipment Repair', 'Electronic Equipment Repair', 'Computer & Laptop Repair',
    'Mobile Phone Repair', 'Machinery Repair & Maintenance', 'Industrial Equipment Maintenance',
    'Welding Services', 'Fabrication Services', 'Plumbing Equipment Maintenance', 'Solar System Maintenance',
    'CCTV Installation & Maintenance', 'Lift & Elevator Maintenance'
  ],

  // 4. Group 4: Institutions & Organisations Categories
  'education and training institutions': [
    'Play Schools & Pre-Schools',
    'Primary & High Schools',
    'Colleges & Universities',
    'Coaching & Competitive Exam Institutes',
    'Professional Training Institutes',
    'Skill Development & Vocational Centres',
    'Special Education Institutions',
    'Language & Music Academies'
  ],
  'healthcare and medical institutions': [
    'Multi-Speciality & General Hospitals',
    'Specialty Hospitals',
    'General & Dental Clinics',
    'Eye Hospitals & Clinics',
    'Diagnostic Centres & Medical Laboratories',
    'Physiotherapy & Rehabilitation Centres',
    'Nursing Homes',
    'Mental Health Institutions',
    'Blood Banks & Medical Trusts'
  ],
  'government and public institutions': [
    'Government Departments & Offices',
    'Municipal Corporations & Civic Bodies',
    'Public Sector Undertakings (PSUs)',
    'Government Boards & Statutory Authorities',
    'Government Agencies & Public Service Institutions',
    'Local Government Bodies (Panchayat, Taluk, Zilla Parishad)',
    'Public Libraries & Civic Centres'
  ],
  'religious and spiritual organisations': [
    'Temples',
    'Churches',
    'Mosques',
    'Gurudwaras',
    'Mutts & Ashrams',
    'Spiritual & Meditation Centres',
    'Religious Trusts & Endowments',
    'Religious Educational Institutions',
    'Pilgrimage Organisations'
  ],
  'ngos charitable and social welfare organisations': [
    'Non-Governmental Organisations (NGOs)',
    'Charitable Trusts & Foundations',
    'Old Age Homes & Senior Care Trusts',
    'Orphanages & Child Welfare Organisations',
    'Disability Support Organisations',
    'Women Empowerment Organisations',
    'Community Development Organisations',
    'Animal Welfare Organisations',
    'Environmental & Disaster Relief NGOs'
  ],
  'media broadcasting and digital content organisations': [
    'Television Channels & Broadcasters',
    'Radio & Community Radio Stations',
    'News Agencies & Online News Platforms',
    'Newspaper & Magazine Publishers',
    'Digital Media Houses',
    'YouTube Channels & Creator Networks',
    'Podcast & Audio Networks'
  ],
  'entertainment cultural and event organisations': [
    'Film & Television Production Houses',
    'Music Labels & Recording Studios',
    'Animation & OTT Content Studios',
    'Theatre & Performing Arts Organisations',
    'Cultural & Heritage Societies',
    'Film Societies & Arts Foundations',
    'Public Event & Festival Committees'
  ],
  'clubs associations and membership organisations': [
    'Sports Clubs & Academies',
    'Social & Recreational Clubs',
    'Trade & Business Associations',
    'Chambers of Commerce',
    'Professional Associations',
    "Residents' Welfare Associations (RWAs)",
    'Cultural & Alumni Associations',
    'Cooperative Societies & Community Organisations'
  ],
  'research science and specialised institutions': [
    'Scientific & Technology Research Centres',
    'Industrial & Policy Research Institutes',
    'Agricultural Research Institutions',
    'Medical & Biotech Research Institutions',
    'Innovation & Start-up Incubation Centres',
    'Environmental Research Organisations',
    'Educational Research & Think Tanks'
  ],

  // Legacy Group 4 Keys (retained for backward-compatible lookup of existing tenants)
  'education and training institution': [
    'Play Schools', 'Pre-Schools', 'Primary Schools', 'High Schools', 'Colleges', 'Universities',
    'Coaching Institutes', 'Competitive Exam Institutes', 'Professional Training Institutes',
    'Skill Development Centres', 'Vocational Training Institutes', 'Special Education Institutions'
  ],
  'healthcare and medical institution': [
    'Multi-Speciality Hospitals', 'General Hospitals', 'Specialty Hospitals', 'General Clinics',
    'Dental Clinics', 'Eye Hospitals & Clinics', 'Diagnostic Centres', 'Medical Laboratories',
    'Physiotherapy Centres', 'Nursing Homes', 'Rehabilitation Centres', 'Mental Health Institutions'
  ],
  'religious and spiritual institution': [
    'Temples', 'Churches', 'Mosques', 'Mutts & Ashrams', 'Spiritual Centres',
    'Religious Trusts', 'Religious Educational Institutions', 'Pilgrimage Organisations'
  ],
  'religious and spiritual institutions': [
    'Temples', 'Churches', 'Mosques', 'Mutts & Ashrams', 'Spiritual Centres',
    'Religious Trusts', 'Religious Educational Institutions', 'Pilgrimage Organisations'
  ],
  'religious and spiritual organisation': [
    'Temples', 'Churches', 'Mosques', 'Mutts & Ashrams', 'Spiritual Centres',
    'Religious Trusts', 'Religious Educational Institutions', 'Pilgrimage Organisations'
  ],
  'ngos charitable trust and social organisation': [
    'Non-Governmental Organisations', 'Charitable Trusts', 'Foundations', 'Old Age Homes',
    'Orphanages', 'Child Welfare Organisations', 'Disability Support Organisations',
    'Women Welfare Organisations', 'Community Development Organisations', 'Animal Welfare Organisations'
  ],
  'ngos charitable trusts and social organisations': [
    'Non-Governmental Organisations', 'Charitable Trusts', 'Foundations', 'Old Age Homes',
    'Orphanages', 'Child Welfare Organisations', 'Disability Support Organisations',
    'Women Welfare Organisations', 'Community Development Organisations', 'Animal Welfare Organisations'
  ],
  'media and broadcasting organisation': [
    'Television Channels', 'Radio Stations', 'News Agencies', 'Newspaper Organisations',
    'Magazine Publishers', 'Digital Media Houses', 'YouTube Channels', 'Podcast Networks', 'Online News Platforms'
  ],
  'media and broadcasting organisations': [
    'Television Channels', 'Radio Stations', 'News Agencies', 'Newspaper Organisations',
    'Magazine Publishers', 'Digital Media Houses', 'YouTube Channels', 'Podcast Networks', 'Online News Platforms'
  ],
  'film entertainment and production house': [
    'Film Production Houses', 'Television Production Houses', 'Music Production Houses',
    'Animation Production Studios', 'Documentary Production Houses', 'OTT Content Production Houses',
    'Theatre Organisations', 'Entertainment Companies'
  ],
  'film entertainment and production houses': [
    'Film Production Houses', 'Television Production Houses', 'Music Production Houses',
    'Animation Production Studios', 'Documentary Production Houses', 'OTT Content Production Houses',
    'Theatre Organisations', 'Entertainment Companies'
  ],
  'government and public sector organisation': [
    'Government Departments', 'Municipal Corporations', 'Government Offices',
    'Public Sector Undertakings (PSUs)', 'Government Boards', 'Government Agencies',
    'Public Service Institutions', 'Local Government Bodies (Panchayat, Taluk, Zilla Parishad)'
  ],
  'government and public sector organisations': [
    'Government Departments', 'Municipal Corporations', 'Government Offices',
    'Public Sector Undertakings (PSUs)', 'Government Boards', 'Government Agencies',
    'Public Service Institutions', 'Local Government Bodies (Panchayat, Taluk, Zilla Parishad)'
  ],
  'club association and membership organisation': [
    'Sports Clubs', 'Social Clubs', 'Trade Associations', 'Business Associations',
    'Professional Associations', "Residents' Welfare Associations (RWAs)", 'Cultural Associations',
    'Cooperative Societies', 'Community Organisations'
  ],
  'research and development institution': [
    'Scientific Research Centres', 'Industrial Research Centres', 'Agricultural Research Institutions',
    'Medical Research Institutions', 'Technology Research Centres',
    'Innovation & Incubation Centres (Start-up Incubators)', 'Environmental Research Organisations', 'Educational Research Institutions'
  ],
  'research and development institutions': [
    'Scientific Research Centres', 'Industrial Research Centres', 'Agricultural Research Institutions',
    'Medical Research Institutions', 'Technology Research Centres',
    'Innovation & Incubation Centres (Start-up Incubators)', 'Environmental Research Organisations', 'Educational Research Institutions'
  ],

  // 5. Default Business Categories
  'manufacturing': [
    'Food Processing Units',
    'Textile & Garment Production',
    'Plastic & Rubber Products',
    'Metal & Fabrication Units',
    'Chemical & Pharmaceutical Plants',
    'Electronics Assembly Plants'
  ],
  'distributor / wholesaler': [
    'General Wholesale Traders',
    'FMCG Wholesalers',
    'Product Distributors',
    'Stockists & Super Stockists',
    'B2B Bulk Suppliers'
  ],
  'retail storefront': [
    'Grocery & Kirana Stores',
    'Supermarkets & Mini Marts',
    'Departmental Stores',
    'Consumer Electronics Stores',
    'Fashion & Apparel Stores'
  ]
};

const normalizeCategoryKey = (catName) => {
  if (!catName) return '';
  return catName
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/\s+&\s+/g, ' and ')
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
};

const getSubCategoriesForCategory = (catName) => {
  if (!catName) return [];
  const targetNorm = normalizeCategoryKey(catName);
  if (CATEGORY_SUBCATEGORIES_MAP[targetNorm]) {
    return CATEGORY_SUBCATEGORIES_MAP[targetNorm];
  }
  for (const [key, list] of Object.entries(CATEGORY_SUBCATEGORIES_MAP)) {
    if (normalizeCategoryKey(key) === targetNorm) {
      return list;
    }
  }
  for (const [key, list] of Object.entries(CATEGORY_SUBCATEGORIES_MAP)) {
    const keyNorm = normalizeCategoryKey(key);
    if (keyNorm.includes(targetNorm) || targetNorm.includes(keyNorm)) {
      return list;
    }
  }
  return [];
};

// Industry Sub-Categories (Fallback / General)
const SUB_CATEGORIES = [
  'Automobile & Spare Parts',
  'Grocery & Provisions',
  'Supermarket & Departmental',
  'Electronics & Electrical Appliances',
  'Fashion, Apparel & Footwear',
  'Pharmacy, Medical & Healthcare',
  'Hardware, Sanitary & Construction',
  'Restaurant, Cafe & Food Services',
  'Professional, IT & Consulting Services',
  'Others'
];

const ALL_ONBOARDING_STEPS = [
  { id: 'business', title: 'Register Business', desc: 'Legal entity & address' },
  { id: 'offering', title: 'Products & Services', desc: 'Select revenue model' },
  { id: 'category', title: 'Business Category', desc: 'Operational tier' },
  { id: 'subcategory', title: 'Industry Sub-Category', desc: 'Specific market segment' },
  { id: 'documents', title: 'Documentations', desc: 'Statutory compliance' },
  { id: 'plan_payment', title: 'Plan & Payment', desc: 'Select tier & activate' }
];

const Onboarding = () => {
  const navigate = useNavigate();
  const { id: customerId } = useParams();
  const [customerToken, setCustomerToken] = useState(() => customerId ? (localStorage.getItem(`customerToken_${customerId}`) || '') : '');
  const getAuthToken = () => customerToken || (customerId ? localStorage.getItem(`customerToken_${customerId}`) : '') || localStorage.getItem('token') || '';

  const handleBackToCustomer = () => {
    if (customerId) {
      navigate(`/admin/customers/${customerId}`);
    } else {
      navigate('/admin/customers');
    }
  };

  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth > 768);

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user'));
    } catch (e) {
      return null;
    }
  });

  const checkIsAlreadyPaid = (u) => {
    if (!u) return false;
    const searchParams = new URLSearchParams(window.location.search);
    const isResume = searchParams.get('resume') === 'true';

    // 1. If explicitly opened via "Resume Setup Wizard" button from profile/dashboard
    if (isResume) return true;

    // 2. If the user has already completed onboarding previously
    if (u.isOnboardingCompleted === true) return true;

    // 3. Or if they already have an active paid subscription plan with a selected planId (not trial/new)
    const hasActivePaidPlan = Boolean(
      u.subscription?.planId &&
      u.subscription.planId.trim() !== '' &&
      u.subscription?.paymentMethod &&
      u.subscription.paymentMethod !== 'Trial' &&
      u.subscription?.validUntil &&
      new Date(u.subscription.validUntil) > new Date()
    );

    return hasActivePaidPlan;
  };

  const [isAlreadyPaid, setIsAlreadyPaid] = useState(() => {
    try {
      const u = JSON.parse(localStorage.getItem('user'));
      return checkIsAlreadyPaid(u);
    } catch (e) {
      return false;
    }
  });

  const activeSteps = isAlreadyPaid 
    ? ALL_ONBOARDING_STEPS.filter(s => s.id !== 'plan_payment')
    : ALL_ONBOARDING_STEPS;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsSidebarOpen(true);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 1. Business Info State
  const [businessInfo, setBusinessInfo] = useState(() => {
    let defaultOwner = '';
    let defaultEmail = '';
    let defaultPhone = '';
    try {
      const stored = JSON.parse(localStorage.getItem('user'));
      if (stored) {
        defaultOwner = stored.fullName || '';
        defaultEmail = stored.email || '';
        defaultPhone = stored.phone || '';
      }
    } catch (e) {}

    return {
      name: '',
      brandName: '',
      ownerName: defaultOwner,
      panNumber: '',
      gstNumber: '',
      regNo: '',
      phone: defaultPhone,
      email: defaultEmail,
      address: '',
      city: '',
      state: '',
      pincode: ''
    };
  });

  const [panChecking, setPanChecking] = useState(false);
  const [panCheckResult, setPanCheckResult] = useState(null);

  // 2. Offering Selection State (Unselected by default)
  const [offeringType, setOfferingType] = useState('');

  // 3. Category State (Unselected by default)
  const [category, setCategory] = useState('');
  const [customCategory, setCustomCategory] = useState('');
  const [selectedProductCategories, setSelectedProductCategories] = useState([]);
  const [selectedServiceCategories, setSelectedServiceCategories] = useState([]);
  const [selectedBothCategories, setSelectedBothCategories] = useState([]);
  const [selectedInstitutionCategories, setSelectedInstitutionCategories] = useState([]);

  const toggleProductCategory = (label) => {
    setSelectedProductCategories(prev => {
      if (prev.includes(label)) {
        return prev.filter(c => c !== label);
      } else {
        return [...prev, label];
      }
    });
  };

  const handleSelectAllProductCategories = () => {
    if (selectedProductCategories.length === PRODUCT_CATEGORIES.length) {
      setSelectedProductCategories([]);
    } else {
      setSelectedProductCategories(PRODUCT_CATEGORIES.map(c => c.label));
    }
  };

  const toggleServiceCategory = (label) => {
    setSelectedServiceCategories(prev => {
      if (prev.includes(label)) {
        return prev.filter(c => c !== label);
      } else {
        return [...prev, label];
      }
    });
  };

  const handleSelectAllServiceCategories = () => {
    if (selectedServiceCategories.length === SERVICE_CATEGORIES.length) {
      setSelectedServiceCategories([]);
    } else {
      setSelectedServiceCategories(SERVICE_CATEGORIES.map(c => c.label));
    }
  };

  const toggleBothCategory = (label) => {
    setSelectedBothCategories(prev => {
      if (prev.includes(label)) {
        return prev.filter(c => c !== label);
      } else {
        return [...prev, label];
      }
    });
  };

  const handleSelectAllBothCategories = () => {
    if (selectedBothCategories.length === BOTH_CATEGORIES.length) {
      setSelectedBothCategories([]);
    } else {
      setSelectedBothCategories(BOTH_CATEGORIES.map(c => c.label));
    }
  };

  const toggleInstitutionCategory = (label) => {
    setSelectedInstitutionCategories(prev => {
      if (prev.includes(label)) {
        return prev.filter(c => c !== label);
      } else {
        return [...prev, label];
      }
    });
  };

  const handleSelectAllInstitutionCategories = () => {
    if (selectedInstitutionCategories.length === INSTITUTION_CATEGORIES.length) {
      setSelectedInstitutionCategories([]);
    } else {
      setSelectedInstitutionCategories(INSTITUTION_CATEGORIES.map(c => c.label));
    }
  };

  // 4. Sub-Category State (Unselected by default)
  const [subCategory, setSubCategory] = useState('');
  const [selectedSubCategories, setSelectedSubCategories] = useState([]);
  const [customSubCategory, setCustomSubCategory] = useState('');

  const getActiveStep3Categories = () => {
    if (offeringType === 'product') return selectedProductCategories;
    if (offeringType === 'service') return selectedServiceCategories;
    if (offeringType === 'both') return selectedBothCategories;
    if (offeringType === 'institution') return selectedInstitutionCategories;
    if (category && category !== 'others') {
      const found = BUSINESS_CATEGORIES.find(c => c.id === category);
      return [found ? found.label : category];
    }
    return [];
  };

  const activeStep3Cats = getActiveStep3Categories();

  const availableSubCategories = (() => {
    const grouped = {};
    const allSet = new Set();
    activeStep3Cats.forEach(cat => {
      const subs = getSubCategoriesForCategory(cat);
      if (subs && subs.length > 0) {
        grouped[cat] = subs;
        subs.forEach(s => allSet.add(s));
      } else {
        const fallback = SUB_CATEGORIES.filter(s => s !== 'Others');
        grouped[cat] = fallback;
        fallback.forEach(s => allSet.add(s));
      }
    });

    if (Object.keys(grouped).length === 0) {
      const fallback = SUB_CATEGORIES.filter(s => s !== 'Others');
      return {
        grouped: { 'General': fallback },
        all: fallback
      };
    }

    return {
      grouped,
      all: Array.from(allSet)
    };
  })();

  const toggleSubCategory = (sub) => {
    setSelectedSubCategories(prev => {
      let next;
      if (prev.includes(sub)) {
        next = prev.filter(s => s !== sub);
      } else {
        next = [...prev, sub];
      }
      setSubCategory(next.join(', '));
      return next;
    });
  };

  const handleSelectAllSubCategories = () => {
    const allSubs = availableSubCategories.all;
    const allSelected = allSubs.length > 0 && allSubs.every(s => selectedSubCategories.includes(s));
    if (allSelected) {
      setSelectedSubCategories([]);
      setSubCategory('');
    } else {
      setSelectedSubCategories([...allSubs]);
      setSubCategory(allSubs.join(', '));
    }
  };

  // 5. Documentations State
  const [documents, setDocuments] = useState({
    pan: '',
    panType: 'ID Card',
    panExpiryDate: '',
    panFileUrl: '',
    panFileName: '',

    gstin: '',
    gstinType: 'Certificate',
    gstinExpiryDate: '',
    gstinFileUrl: '',
    gstinFileName: '',

    msme: '',
    msmeType: 'Registration',
    msmeExpiryDate: '',
    msmeFileUrl: '',
    msmeFileName: '',

    fssai: '',
    fssaiType: 'License',
    fssaiExpiryDate: '',
    fssaiFileUrl: '',
    fssaiFileName: '',

    tradeLicense: ''
  });
  const [uploadedFiles, setUploadedFiles] = useState({});
  const [customDocuments, setCustomDocuments] = useState([]);
  const [uploadingDocKey, setUploadingDocKey] = useState(null);

  // 6. Plan & Payment State (Unselected by default)
  const [pricingPlans, setPricingPlans] = useState([]);
  const [selectedPlanId, setSelectedPlanId] = useState('');
  const [billingCycle, setBillingCycle] = useState('Monthly'); // 'Monthly' | 'Annual'
  const [paymentMethod, setPaymentMethod] = useState(''); // 'upi_qr' | 'razorpay'
  const [showRazorpayModal, setShowRazorpayModal] = useState(false);
  const [razorpayTab, setRazorpayTab] = useState('card');
  const [upiVerified, setUpiVerified] = useState(false);
  const [isVerifyingPayment, setIsVerifyingPayment] = useState(false);
  const [adminUpiId, setAdminUpiId] = useState('biztech@upi');
  const [razorpayKeyId, setRazorpayKeyId] = useState('rzp_test_U2JoYZ0nibt5sL');
  const [upiCopied, setUpiCopied] = useState(false);
  const [utrNumber, setUtrNumber] = useState('');
  const [proofFile, setProofFile] = useState(null);
  const [proofPreview, setProofPreview] = useState(null);
  const [uploadingProof, setUploadingProof] = useState(false);
  const [submittedApprovalData, setSubmittedApprovalData] = useState(null);

  const handleProofFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setProofFile(file);
      setError('');
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setProofPreview(reader.result);
        };
        reader.readAsDataURL(file);
      } else {
        setProofPreview(null);
      }
    }
  };

  // Fetch Payment Configuration (Admin UPI ID & Razorpay Public Key)
  useEffect(() => {
    const fetchPaymentConfig = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/payment/config`);
        if (res.ok) {
          const data = await res.json();
          if (data.upiId) setAdminUpiId(data.upiId);
          if (data.razorpayKeyId) setRazorpayKeyId(data.razorpayKeyId);
        }
      } catch (err) {
        console.error('Error fetching payment config:', err);
      }
    };
    fetchPaymentConfig();
  }, []);

  // Address parser to extract street, city, state, and pincode from combined address string
  const parseAddressComponents = (fullAddressStr) => {
    if (!fullAddressStr || typeof fullAddressStr !== 'string') {
      return { street: '', city: '', state: '', pincode: '' };
    }

    const str = fullAddressStr.trim();
    let pincode = '';
    const pinMatch = str.match(/\b(\d{6})\b/);
    if (pinMatch) {
      pincode = pinMatch[1];
    }

    let cleaned = str.replace(/[-–—]?\s*\b\d{6}\b.*$/, '').trim();
    if (cleaned.endsWith(',')) cleaned = cleaned.slice(0, -1).trim();

    const parts = cleaned.split(',').map(p => p.trim()).filter(Boolean);

    let state = '';
    let city = '';
    let street = '';

    if (parts.length >= 3) {
      state = parts[parts.length - 1];
      city = parts[parts.length - 2];
      street = parts.slice(0, parts.length - 2).join(', ');
    } else if (parts.length === 2) {
      city = parts[parts.length - 1];
      street = parts[0];
    } else {
      street = cleaned;
    }

    return { street, city, state, pincode };
  };

  const populateFromUserData = (u) => {
    if (!u) return;
    setCurrentUser(u);

    const paid = checkIsAlreadyPaid(u);
    setIsAlreadyPaid(paid);

    // Business info
    const existingPan = (
      u.documents?.pan ||
      u.panNumber ||
      u.singleBusiness?.panNumber ||
      u.businesses?.[0]?.panNumber ||
      ''
    ).trim().toUpperCase();

    const existingGst = (
      u.documents?.gstin ||
      u.gstNumber ||
      u.singleBusiness?.gstNumber ||
      u.singleBusiness?.taxNumber ||
      u.businesses?.[0]?.gstNumber ||
      ''
    ).trim().toUpperCase();

    const existingOwner = (
      u.ownerName ||
      u.fullName ||
      u.singleBusiness?.ownerName ||
      u.businesses?.[0]?.ownerName ||
      ''
    ).trim();

    const existingBizName = (
      u.businessName ||
      u.singleBusiness?.name ||
      u.businesses?.[0]?.name ||
      ''
    ).trim();

    const existingBrand = (
      u.brandName ||
      u.singleBusiness?.brandName ||
      u.businesses?.[0]?.brandName ||
      ''
    ).trim();

    const existingReg = (
      u.regNo ||
      u.singleBusiness?.regNo ||
      u.businesses?.[0]?.regNo ||
      ''
    ).trim();

    // Address & components parsing
    const rawAddress = (
      u.streetAddress ||
      u.singleBusiness?.streetAddress ||
      u.businesses?.[0]?.streetAddress ||
      u.address ||
      u.singleBusiness?.address ||
      u.businesses?.[0]?.address ||
      ''
    ).trim();

    const rawCity = (u.city || u.singleBusiness?.city || u.businesses?.[0]?.city || '').trim();
    const rawState = (u.state || u.singleBusiness?.state || u.businesses?.[0]?.state || '').trim();
    const rawPincode = (u.pincode || u.singleBusiness?.pincode || u.businesses?.[0]?.pincode || '').trim();

    const parsed = parseAddressComponents(rawAddress);

    const finalCity = rawCity || parsed.city;
    const finalState = rawState || parsed.state;
    const finalPincode = rawPincode || parsed.pincode;
    const finalStreet = (rawCity && rawState && rawPincode) ? rawAddress : (parsed.street || rawAddress);

    setBusinessInfo(prev => ({
      ...prev,
      name: existingBizName || prev.name,
      brandName: existingBrand || prev.brandName,
      ownerName: existingOwner || prev.ownerName,
      panNumber: existingPan || prev.panNumber,
      gstNumber: existingGst || prev.gstNumber,
      regNo: existingReg || prev.regNo,
      phone: u.phone || prev.phone,
      email: u.email || prev.email,
      address: finalStreet || prev.address,
      city: finalCity || prev.city,
      state: finalState || prev.state,
      pincode: finalPincode || prev.pincode
    }));

    if (existingPan && existingPan.length === 10) {
      setPanCheckResult({ checked: true, exists: false, message: 'PAN is registered with your account.' });
    }

    // Documents
    const docData = u.documents || {};
    setDocuments(prev => ({
      ...prev,
      pan: existingPan || docData.pan || prev.pan,
      panType: docData.panType || 'ID Card',
      panExpiryDate: docData.panExpiryDate ? new Date(docData.panExpiryDate).toISOString().split('T')[0] : prev.panExpiryDate,
      panFileUrl: docData.panFileUrl || prev.panFileUrl,
      panFileName: docData.panFileName || prev.panFileName,

      gstin: existingGst || docData.gstin || prev.gstin,
      gstinType: docData.gstinType || 'Certificate',
      gstinExpiryDate: docData.gstinExpiryDate ? new Date(docData.gstinExpiryDate).toISOString().split('T')[0] : prev.gstinExpiryDate,
      gstinFileUrl: docData.gstinFileUrl || prev.gstinFileUrl,
      gstinFileName: docData.gstinFileName || prev.gstinFileName,

      msme: docData.msme || prev.msme,
      msmeType: docData.msmeType || 'Registration',
      msmeExpiryDate: docData.msmeExpiryDate ? new Date(docData.msmeExpiryDate).toISOString().split('T')[0] : prev.msmeExpiryDate,
      msmeFileUrl: docData.msmeFileUrl || prev.msmeFileUrl,
      msmeFileName: docData.msmeFileName || prev.msmeFileName,

      fssai: docData.fssai || prev.fssai,
      fssaiType: docData.fssaiType || 'License',
      fssaiExpiryDate: docData.fssaiExpiryDate ? new Date(docData.fssaiExpiryDate).toISOString().split('T')[0] : prev.fssaiExpiryDate,
      fssaiFileUrl: docData.fssaiFileUrl || prev.fssaiFileUrl,
      fssaiFileName: docData.fssaiFileName || prev.fssaiFileName,

      tradeLicense: docData.tradeLicense || prev.tradeLicense
    }));

    // Uploaded files labels
    setUploadedFiles(prev => ({
      ...prev,
      ...(docData.panFileUrl ? { pan: docData.panFileName || 'PAN Document' } : {}),
      ...(docData.gstinFileUrl ? { gstin: docData.gstinFileName || 'GSTIN Document' } : {}),
      ...(docData.msmeFileUrl ? { msme: docData.msmeFileName || 'MSME Document' } : {}),
      ...(docData.fssaiFileUrl ? { fssai: docData.fssaiFileName || 'FSSAI Document' } : {})
    }));

    // Custom documents
    if (Array.isArray(docData.customDocuments) && docData.customDocuments.length > 0) {
      setCustomDocuments(docData.customDocuments.map((cd, index) => ({
        id: cd._id || cd.id || Date.now() + index,
        name: cd.name || '',
        type: cd.type || 'Registration',
        number: cd.number || '',
        expiryDate: cd.expiryDate ? new Date(cd.expiryDate).toISOString().split('T')[0] : '',
        fileUrl: cd.fileUrl || '',
        fileName: cd.fileName || ''
      })));
    }

    // Offering & Categories
    const offType = u.offeringType || u.businessOfferingType || '';
    if (offType) {
      setOfferingType(offType);
      const catList = Array.isArray(u.categories) && u.categories.length > 0
        ? u.categories
        : (u.category ? u.category.split(',').map(s => s.trim()) : []);

      if (offType === 'product') setSelectedProductCategories(catList);
      else if (offType === 'service') setSelectedServiceCategories(catList);
      else if (offType === 'both') setSelectedBothCategories(catList);
      else if (offType === 'institution') setSelectedInstitutionCategories(catList);
      else setCategory(u.category || '');
    }

    if (u.subCategory) {
      setSubCategory(u.subCategory);
      const subs = u.subCategory.split(',').map(s => s.trim()).filter(Boolean);
      setSelectedSubCategories(subs);
    }

    // Subscription
    if (u.subscription) {
      if (u.subscription.planId) setSelectedPlanId(u.subscription.planId);
      if (u.subscription.billingCycle) setBillingCycle(u.subscription.billingCycle);
    }
  };

  // Prefill initial user contact details if logged in
  useEffect(() => {
    const adminToken = localStorage.getItem('adminToken');
    if (!adminToken && !localStorage.getItem('token')) {
      navigate('/login', { replace: true });
      return;
    }

    if (customerId) {
      setLoading(true);
      fetch(`${import.meta.env.VITE_API_URL}/api/admin/impersonate/${customerId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        }
      })
      .then(res => res.json())
      .then(data => {
        if (data.token) {
          setCustomerToken(data.token);
          localStorage.setItem(`customerToken_${customerId}`, data.token);
          // Fetch fresh user profile
          fetch(`${import.meta.env.VITE_API_URL}/api/auth/me`, {
            headers: { 'Authorization': `Bearer ${data.token}` }
          })
          .then(r => r.ok ? r.json() : null)
          .then(userData => {
            if (userData) {
              populateFromUserData(userData);
            } else if (data.user) {
              populateFromUserData(data.user);
            }
          });
        }
      })
      .catch(err => {
        console.error('Error fetching customer session in admin onboarding:', err);
      })
      .finally(() => {
        setLoading(false);
      });
    } else {
      const token = getAuthToken();
      if (token) {
        fetch(`${import.meta.env.VITE_API_URL}/api/auth/me`, {
          headers: { 'Authorization': `Bearer ${token}` }
        })
        .then(res => res.ok ? res.json() : null)
        .then(userData => {
          if (userData) populateFromUserData(userData);
        });
      }
    }
  }, [customerId, navigate]);

  // Fetch Pricing Plans
  useEffect(() => {
    const fetchPricing = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/pricing`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setPricingPlans(data);
          }
        }
      } catch (err) {
        console.error('Error fetching plans:', err);
      }
    };
    fetchPricing();
  }, []);

  const defaultPlans = [
    { title: 'Type 1: Sole Operator', amount: 1000, desc: '1 Owner • 1 Shop • Basic billing & inventory' },
    { title: 'Type 2: Single Branch + Staff', amount: 2000, desc: '1 Store • Staff attendance • Barcode POS' },
    { title: 'Type 3: Multi-Branch Enterprise', amount: 3000, desc: 'Multiple branches • Inter-store stock transfers' },
    { title: 'Type 4: Multi-Business Conglomerate', amount: 4000, desc: 'Multiple businesses • Holding rollups' }
  ];

  const getPlanDetails = (title) => {
    if (!title) return null;
    const plan = pricingPlans.find(p => p.customerType === title);
    const defaultP = defaultPlans.find(p => p.title === title) || defaultPlans[1];
    const monthlyBase = plan ? Number(plan.amount) : defaultP.amount;
    const discountPercent = (plan && typeof plan.annualDiscountPercent === 'number') ? plan.annualDiscountPercent : 0;
    const fullAnnual = monthlyBase * 12;

    if (billingCycle === 'Annual') {
      const discountedAnnual = discountPercent > 0 
        ? Math.round(fullAnnual * (1 - discountPercent / 100))
        : fullAnnual;
      return {
        title,
        desc: plan?.description || defaultP.desc,
        monthlyAmount: monthlyBase,
        fullAnnual,
        discountPercent,
        savings: fullAnnual - discountedAnnual,
        amount: discountedAnnual,
        isAnnual: true
      };
    }

    return {
      title,
      desc: plan?.description || defaultP.desc,
      monthlyAmount: monthlyBase,
      fullAnnual,
      discountPercent,
      savings: 0,
      amount: monthlyBase,
      isAnnual: false
    };
  };

  const activePlan = getPlanDetails(selectedPlanId);
  const grandTotal = activePlan ? activePlan.amount : 0;

  // Document File Upload Handler (uploads directly to backend /api/documents/upload)
  const handleOnboardingFileUpload = async (docKey, e, isCustom = false) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploadingDocKey(String(docKey));
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/documents/upload`, {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to upload document file');
      }

      if (isCustom) {
        setCustomDocuments(prev => prev.map(doc => 
          doc.id === docKey 
            ? { ...doc, fileUrl: data.fileUrl, fileName: data.originalName || file.name } 
            : doc
        ));
      } else {
        setDocuments(prev => ({
          ...prev,
          [`${docKey}FileUrl`]: data.fileUrl,
          [`${docKey}FileName`]: data.originalName || file.name
        }));
        setUploadedFiles(prev => ({
          ...prev,
          [docKey]: data.originalName || file.name
        }));
      }
    } catch (err) {
      console.error('File upload error:', err);
      alert(err.message || 'File upload failed');
    } finally {
      setUploadingDocKey(null);
    }
  };

  // Custom Document Handlers
  const handleAddCustomDoc = () => {
    setCustomDocuments(prev => [
      ...prev,
      { id: Date.now(), name: '', type: 'Registration', number: '', expiryDate: '', fileUrl: '', fileName: '' }
    ]);
  };

  const handleRemoveCustomDoc = (id) => {
    setCustomDocuments(prev => prev.filter(doc => doc.id !== id));
  };

  const updateCustomDoc = (id, field, value) => {
    setCustomDocuments(prev => prev.map(doc => 
      doc.id === id ? { ...doc, [field]: value } : doc
    ));
  };

  // Helper to format PAN input (5 letters, 4 numbers, 1 letter - exactly 10 characters)
  const formatPanNumber = (input) => {
    if (!input) return '';
    const raw = input.toUpperCase().replace(/[^A-Z0-9]/g, '');
    let result = '';
    for (let i = 0; i < raw.length && result.length < 10; i++) {
      const ch = raw[i];
      const len = result.length;
      if (len < 5) {
        if (/[A-Z]/.test(ch)) result += ch;
      } else if (len < 9) {
        if (/[0-9]/.test(ch)) result += ch;
      } else if (len === 9) {
        if (/[A-Z]/.test(ch)) result += ch;
      }
    }
    return result;
  };

  // PAN Check Handler
  const checkPanAvailability = async (pan) => {
    if (!pan || pan.length !== 10) {
      setPanCheckResult(null);
      return;
    }
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!panRegex.test(pan)) {
      setPanCheckResult({ checked: true, exists: false, invalidFormat: true, message: 'Invalid PAN format. Must be 5 letters, 4 numbers, 1 letter (e.g. ABCDE1234F)' });
      return;
    }

    try {
      setPanChecking(true);
      const token = getAuthToken();
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/check-pan?pan=${encodeURIComponent(pan)}`, {
        headers: token ? { 'Authorization': `Bearer ${token}` } : {}
      });
      const data = await res.json();
      if (!res.ok || data.exists) {
        setPanCheckResult({ checked: true, exists: true, invalidFormat: false, message: data.message || `The PAN card number ${pan} is already registered.` });
      } else {
        setPanCheckResult({ checked: true, exists: false, invalidFormat: false, message: 'PAN is available and unique.' });
      }
    } catch (err) {
      console.error('PAN check error:', err);
    } finally {
      setPanChecking(false);
    }
  };

  // Step Validation
  const validateCurrentStep = () => {
    setError('');
    if (currentStep === 0) {
      if (!businessInfo.name.trim()) {
        setError('Please enter your business or legal company name.');
        return false;
      }
      if (!businessInfo.ownerName || !businessInfo.ownerName.trim()) {
        setError('Business Owner Name is mandatory. Please enter the owner name.');
        return false;
      }
      if (!businessInfo.panNumber || !businessInfo.panNumber.trim()) {
        setError('PAN Card Number is mandatory. Please enter your business PAN.');
        return false;
      }
      const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
      const cleanPan = businessInfo.panNumber.trim().toUpperCase();
      if (!panRegex.test(cleanPan)) {
        setError('Invalid PAN format. Must be 10 characters (5 capital letters, 4 digits, 1 capital letter, e.g. ABCDE1234F).');
        return false;
      }
      if (panCheckResult?.exists) {
        setError(panCheckResult.message || `The PAN card number ${cleanPan} is already registered with another business.`);
        return false;
      }
      if (businessInfo.gstNumber && businessInfo.gstNumber.trim()) {
        const cleanGst = businessInfo.gstNumber.trim().toUpperCase();
        if (cleanGst.length !== 15) {
          setError('GST Number should be 15 alphanumeric characters (e.g. 29ABCDE1234F1Z5).');
          return false;
        }
      }
      if (!businessInfo.phone.trim() || businessInfo.phone.length < 10) {
        setError('Please enter a valid 10-digit phone number.');
        return false;
      }
      if (!businessInfo.email.trim() || !businessInfo.email.includes('@')) {
        setError('Please enter a valid business email.');
        return false;
      }
      if (!businessInfo.address.trim()) {
        setError('Please enter your street address.');
        return false;
      }
      if (!businessInfo.city.trim() || !businessInfo.state.trim() || !businessInfo.pincode.trim()) {
        setError('Please complete city, state, and pincode.');
        return false;
      }
    } else if (currentStep === 1) {
      if (!offeringType) {
        setError('Please select a commercial offering group (Group 1, 2, 3, or 4).');
        return false;
      }
    } else if (currentStep === 2) {
      if (offeringType === 'product') {
        if (!selectedProductCategories || selectedProductCategories.length === 0) {
          setError('Please select at least one product business category.');
          return false;
        }
      } else if (offeringType === 'service') {
        if (!selectedServiceCategories || selectedServiceCategories.length === 0) {
          setError('Please select at least one service business category.');
          return false;
        }
      } else if (offeringType === 'both') {
        if (!selectedBothCategories || selectedBothCategories.length === 0) {
          setError('Please select at least one product & service business category.');
          return false;
        }
      } else if (offeringType === 'institution') {
        if (!selectedInstitutionCategories || selectedInstitutionCategories.length === 0) {
          setError('Please select at least one institution or organization category.');
          return false;
        }
      } else {
        if (!category) {
          setError('Please select a business category to continue.');
          return false;
        }
        if (category === 'others' && !customCategory.trim()) {
          setError('Please specify your custom category.');
          return false;
        }
      }
    } else if (currentStep === 3) {
      if (!subCategory && selectedSubCategories.length === 0) {
        setError('Please select at least one industry sub-category to continue.');
        return false;
      }
      const hasOthers = selectedSubCategories.some(s => s === 'Others' || s.startsWith('Others')) || subCategory === 'Others';
      if (hasOthers && !customSubCategory.trim()) {
        setError('Please specify your custom industry segment.');
        return false;
      }
    } else if (currentStep === 4) {
      const panNum = (documents.pan || businessInfo.panNumber || '').trim().toUpperCase();
      if (!panNum) {
        setError('PAN Card Number is mandatory. Please enter your business or proprietor PAN.');
        return false;
      }
      const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
      if (!panRegex.test(panNum)) {
        setError('Invalid PAN format. Must be 10 characters (5 capital letters, 4 digits, 1 capital letter, e.g. ABCDE1234F).');
        return false;
      }
      if (!documents.panFileUrl || !documents.panFileUrl.trim()) {
        setError('PAN Card image or document upload is mandatory. Please upload your PAN card file to proceed.');
        return false;
      }
    }
    return true;
  };

  const handleNext = async () => {
    if (!validateCurrentStep()) return;

    // Verify PAN uniqueness on step 0
    if (currentStep === 0) {
      const cleanPan = businessInfo.panNumber.trim().toUpperCase();
      try {
        setLoading(true);
        const token = getAuthToken();
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/check-pan?pan=${encodeURIComponent(cleanPan)}`, {
          headers: token ? { 'Authorization': `Bearer ${token}` } : {}
        });
        const data = await res.json();
        if (!res.ok || data.exists) {
          setError(data.message || `This PAN Card Number (${cleanPan}) is already registered with another business. Please use a unique PAN.`);
          setPanCheckResult({ checked: true, exists: true, message: data.message });
          setLoading(false);
          return;
        }
        setPanCheckResult({ checked: true, exists: false, message: 'PAN is available and unique.' });
      } catch (err) {
        console.error('PAN verification error:', err);
      } finally {
        setLoading(false);
      }

      // Sync with documents
      setDocuments(prev => ({ 
        ...prev, 
        pan: cleanPan,
        gstin: (businessInfo.gstNumber || '').trim().toUpperCase() || prev.gstin
      }));
    }

    if (currentStep === 4) {
      const cleanPan = (documents.pan || businessInfo.panNumber || '').trim().toUpperCase();
      setBusinessInfo(prev => ({ ...prev, panNumber: cleanPan }));
      setDocuments(prev => ({ ...prev, pan: cleanPan }));
    }

    if (currentStep < activeSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (isAlreadyPaid && currentStep === 4) {
      handleCompleteOnboarding();
    }
  };

  const handleBack = () => {
    setError('');
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Final Onboarding Completion
  const handleCompleteOnboarding = async (paymentOverride = null, txnIdOverride = null, paymentProofPayload = null) => {
    setLoading(true);
    setError('');

    const cleanPanCheck = (businessInfo.panNumber || documents.pan || '').trim().toUpperCase();
    const cleanPanFileUrlCheck = (documents.panFileUrl || '').trim();

    if (!cleanPanCheck) {
      setError('PAN Card Number is mandatory. Please enter your PAN number in Step 5.');
      setCurrentStep(4);
      setLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (!cleanPanFileUrlCheck) {
      setError('PAN Card document / image upload is mandatory. Please upload your PAN card file in Step 5.');
      setCurrentStep(4);
      setLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const token = getAuthToken();
    let selectedFinalCategory = category;
    let selectedCategoriesList = [];
    if (offeringType === 'product') {
      selectedFinalCategory = selectedProductCategories.join(', ');
      selectedCategoriesList = selectedProductCategories;
    } else if (offeringType === 'service') {
      selectedFinalCategory = selectedServiceCategories.join(', ');
      selectedCategoriesList = selectedServiceCategories;
    } else if (offeringType === 'both') {
      selectedFinalCategory = selectedBothCategories.join(', ');
      selectedCategoriesList = selectedBothCategories;
    } else if (offeringType === 'institution') {
      selectedFinalCategory = selectedInstitutionCategories.join(', ');
      selectedCategoriesList = selectedInstitutionCategories;
    } else if (category === 'others') {
      selectedFinalCategory = customCategory.trim() || 'General Business';
      selectedCategoriesList = [selectedFinalCategory];
    } else {
      const found = BUSINESS_CATEGORIES.find(c => c.id === category);
      selectedFinalCategory = found ? found.label : category;
      selectedCategoriesList = [selectedFinalCategory];
    }

    const selectedFinalSubCategory = selectedSubCategories.length > 0
      ? selectedSubCategories.map(s => (s === 'Others' || s.startsWith('Others')) ? (customSubCategory.trim() || 'Others') : s).join(', ')
      : (subCategory === 'Others' ? (customSubCategory.trim() || 'General Trade') : subCategory);

    // Determine active operational modules according to offeringType
    const modules = ['sales', 'expenses', 'customers', 'documents', 'reminders'];
    if (offeringType === 'product' || offeringType === 'both') {
      modules.push('products_services', 'inventory', 'purchases');
    }
    if (offeringType === 'service' || offeringType === 'both' || offeringType === 'institution') {
      if (!modules.includes('products_services')) modules.push('products_services');
    }

    const resolvedMethod = paymentOverride || paymentMethod;

    const cleanPan = (businessInfo.panNumber || '').trim().toUpperCase();
    const cleanGst = (businessInfo.gstNumber || '').trim().toUpperCase();
    const cleanOwner = (businessInfo.ownerName || '').trim();

    // Prepare structured catalogueData for seeding categories & subcategories into Products/Services
    const chosenCategories = selectedCategoriesList && selectedCategoriesList.length > 0 
      ? selectedCategoriesList 
      : (selectedFinalCategory ? [selectedFinalCategory] : []);

    const catalogueData = [];
    chosenCategories.forEach(catTitle => {
      const mappedSubs = (availableSubCategories.grouped && availableSubCategories.grouped[catTitle]) 
        || getSubCategoriesForCategory(catTitle) 
        || [];

      const userSelectedSubs = mappedSubs.filter(sub => 
        selectedSubCategories.includes(sub) || 
        subCategory === sub ||
        (typeof subCategory === 'string' && subCategory.split(',').map(s => s.trim()).includes(sub))
      );

      catalogueData.push({
        categoryName: catTitle,
        subCategories: userSelectedSubs,
        itemType: (offeringType === 'service') ? 'Service' : 'Product'
      });
    });

    const payload = {
      isSetupUpdate: isAlreadyPaid,
      panNumber: cleanPan,
      ownerName: cleanOwner,
      gstNumber: cleanGst,
      catalogueData,
      singleBusiness: {
        name: businessInfo.name,
        brandName: businessInfo.brandName,
        ownerName: cleanOwner,
        contactPerson: cleanOwner,
        panNumber: cleanPan,
        gstNumber: cleanGst,
        taxNumber: cleanGst,
        regNo: businessInfo.regNo,
        phone: businessInfo.phone,
        email: businessInfo.email,
        streetAddress: businessInfo.address,
        city: businessInfo.city,
        state: businessInfo.state,
        pincode: businessInfo.pincode,
        address: `${businessInfo.address}, ${businessInfo.city}, ${businessInfo.state} - ${businessInfo.pincode}`,
        category: selectedFinalCategory,
        categories: selectedCategoriesList
      },
      businessName: businessInfo.name,
      streetAddress: businessInfo.address,
      city: businessInfo.city,
      state: businessInfo.state,
      pincode: businessInfo.pincode,
      address: `${businessInfo.address}, ${businessInfo.city}, ${businessInfo.state} - ${businessInfo.pincode}`,
      regNo: businessInfo.regNo,
      phone: businessInfo.phone,
      offeringType,
      businessOfferingType: offeringType,
      category: selectedFinalCategory,
      categories: selectedCategoriesList,
      subCategory: selectedFinalSubCategory,
      documents: {
        ...documents,
        pan: cleanPan,
        gstin: cleanGst || documents.gstin,
        customDocuments: customDocuments.filter(d => (d.name || '').trim() || (d.number || '').trim() || d.fileUrl || d.fileName)
      },
      modules,
      subscription: isAlreadyPaid ? {
        planId: currentUser?.subscription?.planId || selectedPlanId || 'starter',
        planName: currentUser?.subscription?.planName || activePlan?.title || 'Active Plan',
        amount: currentUser?.subscription?.amount ?? grandTotal,
        billingCycle: currentUser?.subscription?.billingCycle || billingCycle,
        paymentMethod: 'Existing Plan',
        paymentStatus: 'Active',
        transactionId: currentUser?.subscription?.transactionId || `TXN-UPDATE`
      } : {
        planId: selectedPlanId,
        planName: activePlan?.title || selectedPlanId || 'Selected Plan',
        amount: grandTotal,
        billingCycle,
        paymentMethod: resolvedMethod,
        paymentStatus: paymentProofPayload ? 'Pending Approval' : 'Active',
        transactionId: txnIdOverride || `TXN-${Date.now()}`
      }
    };

    if (paymentProofPayload) {
      payload.paymentProof = paymentProofPayload;
    }

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/onboarding`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to complete onboarding');
      }

      if (data.isPendingApproval) {
        // Clear local session tokens so user cannot bypass without approval (only when not in admin view)
        if (!customerId) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          localStorage.removeItem('modules');
          localStorage.removeItem('tenantType');
        }

        setSubmittedApprovalData({
          businessName: businessInfo.name || 'Your Business',
          brandName: businessInfo.brandName || '',
          ownerName: cleanOwner || 'Business Owner',
          email: businessInfo.email,
          phone: businessInfo.phone,
          planTitle: activePlan?.title || selectedPlanId || 'Selected Plan',
          billingCycle,
          grandTotal,
          utrNumber: txnIdOverride || utrNumber,
          proofUrl: paymentProofPayload?.proofUrl || proofPreview,
          fileName: paymentProofPayload?.originalFileName || proofFile?.name || 'Payment Receipt',
          submittedAt: new Date()
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      // Update local session
      if (data.user && !customerId) {
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('tenantType', String(data.user.businessType || 1));
        localStorage.setItem('modules', JSON.stringify(data.user.modules || modules));
      }

      // Return back to customer profile in admin portal
      if (customerId) {
        navigate(`/admin/customers/${customerId}`, { replace: true });
      } else {
        navigate('/admin/customers', { replace: true });
      }
    } catch (err) {
      console.error('Onboarding completion error:', err);
      setError(err.message || 'Server error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // UPI QR Payment & Proof Submission Handler
  const handleUpiSubmit = async () => {
    setError('');
    if (!selectedPlanId) {
      setError('Please select a subscription plan before submitting.');
      return;
    }
    const cleanUtr = (utrNumber || '').trim();
    if (!cleanUtr || cleanUtr.length < 6) {
      setError('Please enter a valid 12-digit UPI Reference / UTR Number.');
      return;
    }

    if (!proofFile) {
      setError('Please upload your payment screenshot or receipt proof before submitting.');
      return;
    }

    try {
      setUploadingProof(true);
      setLoading(true);

      const formData = new FormData();
      formData.append('proof', proofFile);

      const uploadRes = await fetch(`${import.meta.env.VITE_API_URL}/api/payment/upload-proof`, {
        method: 'POST',
        body: formData
      });

      const uploadData = await uploadRes.json();
      if (!uploadRes.ok || !uploadData.success) {
        throw new Error(uploadData.message || 'Failed to upload payment proof file');
      }

      const proofPayload = {
        utrNumber: cleanUtr,
        proofUrl: uploadData.fileUrl,
        originalFileName: uploadData.originalName || proofFile.name
      };

      await handleCompleteOnboarding('UPI (Admin QR)', cleanUtr, proofPayload);
    } catch (err) {
      console.error('UPI submission error:', err);
      setError(err.message || 'Failed to submit payment verification. Please try again.');
    } finally {
      setUploadingProof(false);
      setLoading(false);
    }
  };

  // Official Razorpay Gateway Checkout Handler
  const handleRazorpayCheckout = async () => {
    setError('');
    if (!selectedPlanId) {
      setError('Please select a subscription plan before proceeding with payment.');
      return;
    }
    setLoading(true);

    // 1. Ensure Razorpay SDK script is loaded
    const loadScript = () => {
      return new Promise((resolve) => {
        if (window.Razorpay) return resolve(true);
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      });
    };

    const isLoaded = await loadScript();
    if (!isLoaded) {
      setShowRazorpayModal(true);
      setLoading(false);
      return;
    }

    try {
      // 2. Call backend to create Razorpay Order
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/payment/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: grandTotal,
          currency: 'INR',
          receipt: `rcpt_${Date.now()}`,
          notes: {
            plan: activePlan?.title || selectedPlanId || 'Selected Plan',
            cycle: billingCycle,
            businessName: businessInfo.name
          }
        })
      });

      const orderData = await res.json();
      if (!res.ok || !orderData.orderId) {
        throw new Error(orderData.message || 'Failed to create Razorpay order');
      }

      // 3. Configure and trigger Razorpay Checkout modal
      const options = {
        key: orderData.keyId || razorpayKeyId || 'rzp_test_U2JoYZ0nibt5sL',
        amount: orderData.amount,
        currency: orderData.currency || 'INR',
        name: 'BizTech Platform',
        description: `${activePlan?.title || selectedPlanId || 'Selected Plan'} (${billingCycle}) Fee Collection`,
        image: '/logo.jpg',
        order_id: orderData.orderId,
        prefill: {
          name: businessInfo.name || 'Business Owner',
          email: businessInfo.email || 'owner@example.com',
          contact: businessInfo.phone || '9999999999'
        },
        theme: {
          color: '#2563EB'
        },
        handler: async function (response) {
          try {
            // 4. Verify payment signature on backend
            const verifyRes = await fetch(`${import.meta.env.VITE_API_URL}/api/payment/verify`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature
              })
            });

            const verifyData = await verifyRes.json();
            if (!verifyRes.ok) {
              throw new Error(verifyData.message || 'Payment signature verification failed');
            }

            // 5. Successfully verified, activate tenant workspace
            await handleCompleteOnboarding('Razorpay', response.razorpay_payment_id);
          } catch (err) {
            console.error('Payment verification error:', err);
            setError(err.message || 'Payment verification failed. Please contact support.');
            setLoading(false);
          }
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (resp) {
        setError(`Payment failed: ${resp.error ? resp.error.description : 'Transaction cancelled'}`);
        setLoading(false);
      });
      rzp.open();
    } catch (err) {
      console.error('Razorpay checkout initialization error:', err);
      // Fallback to internal card modal
      setShowRazorpayModal(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-color, #F8FAFC)', display: 'flex' }}>
      
      {/* Backdrop for mobile */}
      <div 
        className={`sidebar-backdrop ${isSidebarOpen ? 'open' : ''}`}
        onClick={() => setIsSidebarOpen(false)}
      ></div>

      {/* Left Sidebar Progress */}
      <div className={`onboarding-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        
        {/* Sidebar Header: height 64px, perfectly aligned with main header */}
        <div className="onboarding-sidebar-header" style={{
          height: '64px',
          minHeight: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          borderBottom: '1px solid var(--border-color, #E2E8F0)',
          background: 'var(--card-bg, #FFFFFF)',
          boxSizing: 'border-box'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={handleBackToCustomer}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '8px', overflow: 'hidden' }}>
              <img src="/logo.jpg" alt="BizTech Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <span style={{ fontSize: '20px', fontWeight: '800', color: 'var(--text-title)', fontFamily: 'Plus Jakarta Sans', letterSpacing: '-0.5px' }}>BizTech</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ThemeToggle size="small" />
            <button className="sidebar-close-btn" onClick={() => setIsSidebarOpen(false)} title="Close Sidebar">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Sidebar Scrollable Body */}
        <div className="onboarding-sidebar-content" style={{ flex: 1, overflowY: 'auto', padding: '32px 24px', boxSizing: 'border-box' }}>
          <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)', marginBottom: '24px', fontWeight: '700' }}>Setup Progress</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative' }}>
            {/* Vertical Line */}
            <div style={{ position: 'absolute', left: '15px', top: '16px', bottom: '16px', width: '2px', background: 'var(--border-color)', zIndex: 0 }}></div>
            
            {activeSteps.map((step, idx) => {
              const isCompleted = idx < currentStep;
              const isActive = idx === currentStep;
              const color = isCompleted ? '#10B981' : isActive ? 'var(--primary-blue, #2563EB)' : 'var(--border-color, #E2E8F0)';
              
              return (
                <div 
                  key={step.id} 
                  style={{ 
                    display: 'flex', 
                    gap: '14px', 
                    zIndex: 1, 
                    cursor: 'pointer',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    background: isActive ? 'rgba(37, 99, 235, 0.08)' : 'transparent',
                    border: isActive ? '1px solid rgba(37, 99, 235, 0.2)' : '1px solid transparent',
                    transition: 'all 0.2s',
                    alignItems: 'center'
                  }}
                  onClick={async () => {
                    if (currentStep === 0 && idx > 0) {
                      if (!validateCurrentStep()) return;
                      const cleanPan = (businessInfo.panNumber || '').trim().toUpperCase();
                      try {
                        const token = getAuthToken();
                        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/check-pan?pan=${encodeURIComponent(cleanPan)}`, {
                          headers: token ? { 'Authorization': `Bearer ${token}` } : {}
                        });
                        const data = await res.json();
                        if (!res.ok || data.exists) {
                          setError(data.message || `This PAN Card Number (${cleanPan}) is already registered with another business.`);
                          setPanCheckResult({ checked: true, exists: true, message: data.message });
                          return;
                        }
                        setPanCheckResult({ checked: true, exists: false, message: 'PAN is available and unique.' });
                      } catch (e) {}
                      setDocuments(prev => ({ ...prev, pan: cleanPan }));
                    }
                    setError('');
                    setCurrentStep(idx);
                    if (window.innerWidth <= 768) setIsSidebarOpen(false);
                  }}
                  title={`Jump to Step ${idx + 1}: ${step.title}`}
                >
                  <div style={{ 
                    width: '32px', height: '32px', borderRadius: '50%', 
                    background: isCompleted ? '#10B981' : isActive ? 'var(--primary-blue, #2563EB)' : 'var(--card-bg, #FFFFFF)', 
                    border: `2px solid ${color}`,
                    color: isCompleted || isActive ? 'white' : 'var(--text-muted, #94A3B8)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    transition: 'all 0.3s',
                    fontWeight: '700',
                    fontSize: '13px',
                    boxShadow: isActive ? '0 0 0 4px rgba(37, 99, 235, 0.15)' : 'none'
                  }}>
                    {isCompleted ? <CheckCircle2 size={16} /> : idx + 1}
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <h4 style={{ margin: '0 0 2px 0', fontSize: '14px', color: isActive ? 'var(--primary-blue, #2563EB)' : (isCompleted ? 'var(--text-title)' : 'var(--text-muted)'), fontWeight: isActive ? '700' : '600', transition: 'color 0.2s' }}>{step.title}</h4>
                    <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-secondary, #64748B)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="onboarding-main" style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, height: '100vh' }}>
        
        {/* Main Content Header: height 64px, perfectly aligned with sidebar header */}
        <div className={`onboarding-header ${isSidebarOpen ? 'hide-on-desktop' : ''}`} style={{
          height: '64px',
          minHeight: '64px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 24px',
          borderBottom: '1px solid var(--border-color, #E2E8F0)',
          background: 'var(--card-bg, #FFFFFF)',
          boxSizing: 'border-box'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={handleBackToCustomer}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '8px', overflow: 'hidden' }}>
              <img src="/logo.jpg" alt="BizTech Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <span style={{ fontSize: '20px', fontWeight: '800', color: 'var(--text-title)', fontFamily: 'Plus Jakarta Sans', letterSpacing: '-0.5px' }}>BizTech</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600' }}>Step {currentStep + 1} of {activeSteps.length}</span>
            <ThemeToggle size="small" />
            <button className="sidebar-close-btn" onClick={() => setIsSidebarOpen(true)} title="Open Steps Sidebar" style={{ display: isSidebarOpen ? 'none' : 'flex' }}>
              <Menu size={22} />
            </button>
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: '36px 24px 60px 24px', overflowY: 'auto' }}>
          <div style={{ maxWidth: '960px', width: '100%' }}>

          {/* Error Alert */}
          {error && (
            <div style={{
              background: '#FEE2E2',
              border: '1px solid #FCA5A5',
              color: '#DC2626',
              padding: '12px 18px',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '500',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {!submittedApprovalData ? (
            <>
          {/* ========================================================================= */}
          {/* STEP 1: REGISTER BUSINESS                                                 */}
          {/* ========================================================================= */}
          {currentStep === 0 && (
            <div style={{ background: 'var(--card-bg, #FFFFFF)', borderRadius: '20px', border: '1px solid var(--border-color, #E2E8F0)', padding: '36px', boxShadow: '0 4px 16px rgba(0,0,0,0.03)' }}>
              <div style={{ marginBottom: '28px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#EFF6FF', color: '#2563EB', padding: '4px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: '700', marginBottom: '8px' }}>
                  <Building2 size={14} /> Step 1: Legal Identity
                </div>
                <h2 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--text-title, #0F172A)', margin: '0 0 6px 0' }}>Register Your Business</h2>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary, #64748B)', margin: 0 }}>Enter your primary business identity and official address for invoices and receipts.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px', marginBottom: '18px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--text-title)', marginBottom: '6px' }}>
                    Business / Company Legal Name <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. Apex Enterprises Pvt Ltd" 
                    value={businessInfo.name}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, name: e.target.value })}
                    style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1px solid var(--border-color, #E2E8F0)', background: 'var(--bg-color, white)', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--text-title)', marginBottom: '6px' }}>
                    Trade / Store Display Name (Optional)
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. Apex Superstore" 
                    value={businessInfo.brandName}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, brandName: e.target.value })}
                    style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1px solid var(--border-color, #E2E8F0)', background: 'var(--bg-color, white)', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              {/* Row 2: Owner Name & Official Business Email */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px', marginBottom: '18px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--text-title)', marginBottom: '6px' }}>
                    Business Owner Name <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. John Doe / Proprietor Name" 
                    value={businessInfo.ownerName}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, ownerName: e.target.value })}
                    style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1px solid var(--border-color, #E2E8F0)', background: 'var(--bg-color, white)', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--text-title)', marginBottom: '6px' }}>
                    Official Business Email <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input 
                    type="email" 
                    placeholder="contact@company.com" 
                    value={businessInfo.email}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, email: e.target.value })}
                    style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1px solid var(--border-color, #E2E8F0)', background: 'var(--bg-color, white)', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              {/* Row 3: Business PAN Card Number & GST Number (Optional) */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px', marginBottom: '18px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-title)' }}>
                      Business PAN Card Number <span style={{ color: '#EF4444' }}>*</span>
                    </label>
                    {panChecking && (
                      <span style={{ fontSize: '11px', color: '#2563EB', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Loader2 size={12} className="animate-spin" /> Verifying...
                      </span>
                    )}
                    {!panChecking && panCheckResult?.checked && panCheckResult.invalidFormat && (
                      <span style={{ fontSize: '11px', color: '#EF4444', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <AlertCircle size={12} /> Invalid Format
                      </span>
                    )}
                    {!panChecking && panCheckResult?.checked && !panCheckResult.invalidFormat && panCheckResult.exists && (
                      <span style={{ fontSize: '11px', color: '#EF4444', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <AlertCircle size={12} /> Already Registered
                      </span>
                    )}
                    {!panChecking && panCheckResult?.checked && !panCheckResult.invalidFormat && !panCheckResult.exists && (
                      <span style={{ fontSize: '11px', color: '#16A34A', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <Check size={12} /> Unique PAN
                      </span>
                    )}
                  </div>
                  <input 
                    type="text" 
                    placeholder="e.g. ABCDE1234F" 
                    maxLength={10}
                    value={businessInfo.panNumber}
                    onChange={(e) => {
                      const clean = formatPanNumber(e.target.value);
                      setBusinessInfo(prev => ({ ...prev, panNumber: clean }));
                      setDocuments(prev => ({ ...prev, pan: clean }));
                      if (clean.length < 10) {
                        setPanCheckResult(null);
                      } else if (clean.length === 10) {
                        checkPanAvailability(clean);
                      }
                    }}
                    onBlur={() => {
                      if (businessInfo.panNumber && businessInfo.panNumber.length === 10) {
                        checkPanAvailability(businessInfo.panNumber);
                      }
                    }}
                    style={{ 
                      width: '100%', 
                      padding: '12px 14px', 
                      borderRadius: '10px', 
                      border: (panCheckResult?.exists || panCheckResult?.invalidFormat) ? '1.5px solid #EF4444' : (panCheckResult?.checked ? '1.5px solid #10B981' : '1px solid var(--border-color, #E2E8F0)'), 
                      background: 'var(--bg-color, white)', 
                      color: 'var(--text-title)', 
                      outline: 'none', 
                      fontSize: '14px', 
                      boxSizing: 'border-box',
                      fontFamily: 'monospace',
                      fontWeight: '700',
                      letterSpacing: '1px'
                    }}
                  />
                  <span style={{ fontSize: '11px', color: (panCheckResult?.exists || panCheckResult?.invalidFormat) ? '#EF4444' : '#64748B', display: 'block', marginTop: '4px' }}>
                    {panCheckResult?.message || 'Must be 5 letters, 4 digits, 1 letter (e.g. ABCDE1234F). Exactly 10 characters.'}
                  </span>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--text-title)', marginBottom: '6px' }}>
                    GST Number (Optional)
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. 29ABCDE1234F1Z5" 
                    maxLength={15}
                    value={businessInfo.gstNumber}
                    onChange={(e) => {
                      const clean = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 15);
                      setBusinessInfo(prev => ({ ...prev, gstNumber: clean }));
                      setDocuments(prev => ({ ...prev, gstin: clean }));
                    }}
                    style={{ 
                      width: '100%', 
                      padding: '12px 14px', 
                      borderRadius: '10px', 
                      border: '1px solid var(--border-color, #E2E8F0)', 
                      background: 'var(--bg-color, white)', 
                      color: 'var(--text-title)', 
                      outline: 'none', 
                      fontSize: '14px', 
                      boxSizing: 'border-box',
                      fontFamily: 'monospace',
                      letterSpacing: '0.5px'
                    }}
                  />
                  <span style={{ fontSize: '11px', color: '#64748B', display: 'block', marginTop: '4px' }}>
                    15-character alphanumeric GSTIN (Optional).
                  </span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px', marginBottom: '18px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--text-title)', marginBottom: '6px' }}>
                    Official Contact Phone <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input 
                    type="tel" 
                    placeholder="+91 9876543210" 
                    value={businessInfo.phone}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, phone: e.target.value })}
                    style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1px solid var(--border-color, #E2E8F0)', background: 'var(--bg-color, white)', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--text-title)', marginBottom: '6px' }}>
                    Street / Building Address <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. Unit 4B, Commercial Market Square, MG Road" 
                    value={businessInfo.address}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, address: e.target.value })}
                    style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1px solid var(--border-color, #E2E8F0)', background: 'var(--bg-color, white)', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '18px', marginBottom: '24px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--text-title)', marginBottom: '6px' }}>
                    City <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. Bangalore" 
                    value={businessInfo.city}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, city: e.target.value })}
                    style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1px solid var(--border-color, #E2E8F0)', background: 'var(--bg-color, white)', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--text-title)', marginBottom: '6px' }}>
                    State <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. Karnataka" 
                    value={businessInfo.state}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, state: e.target.value })}
                    style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1px solid var(--border-color, #E2E8F0)', background: 'var(--bg-color, white)', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--text-title)', marginBottom: '6px' }}>
                    Pincode <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. 560001" 
                    value={businessInfo.pincode}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, pincode: e.target.value })}
                    style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1px solid var(--border-color, #E2E8F0)', background: 'var(--bg-color, white)', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 2: PRODUCT & SERVICE SELECTION                                       */}
          {/* ========================================================================= */}
          {currentStep === 1 && (
            <div style={{ background: 'var(--card-bg, #FFFFFF)', borderRadius: '20px', border: '1px solid var(--border-color, #E2E8F0)', padding: '36px', boxShadow: '0 4px 16px rgba(0,0,0,0.03)' }}>
              <div style={{ marginBottom: '28px', textAlign: 'center' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#EFF6FF', color: '#2563EB', padding: '4px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: '700', marginBottom: '8px' }}>
                  <Package size={14} /> Step 2: Commercial Offering
                </div>
                <h2 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--text-title, #0F172A)', margin: '0 0 6px 0' }}>What Does Your Business Offer?</h2>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary, #64748B)', margin: 0 }}>This automatically configures your sidebar navigation and inventory modules.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                {/* Option 1: Businesses that Sell Only Products */}
                <div 
                  onClick={() => setOfferingType('product')}
                  style={{
                    border: offeringType === 'product' ? '2px solid #2563EB' : '1px solid var(--border-color, #E2E8F0)',
                    background: offeringType === 'product' ? 'rgba(37,99,235,0.03)' : 'var(--card-bg, white)',
                    borderRadius: '16px',
                    padding: '28px 20px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    position: 'relative',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  {offeringType === 'product' && (
                    <div style={{ position: 'absolute', top: '12px', right: '12px', color: '#2563EB' }}>
                      <CheckCircle2 size={20} />
                    </div>
                  )}
                  <div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '800', padding: '4px 12px', borderRadius: '20px', background: '#EFF6FF', color: '#1D4ED8', border: '1px solid #BFDBFE', marginBottom: '14px' }}>
                      Group 1
                    </div>
                    <h3 style={{ fontSize: '17px', fontWeight: '700', color: 'var(--text-title)', margin: '0 0 8px 0' }}>Businesses that Sell Only Products</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5', margin: 0 }}>
                      Sells tangible goods, retail items, or wholesale stock.
                    </p>
                  </div>
                  <div style={{ marginTop: '20px', padding: '7px 10px', background: '#F1F5F9', borderRadius: '8px', fontSize: '11px', color: '#475569', fontWeight: '600' }}>
                    Enables: Products, Stock & Purchases
                  </div>
                </div>

                {/* Option 2: Service Based Business */}
                <div 
                  onClick={() => setOfferingType('service')}
                  style={{
                    border: offeringType === 'service' ? '2px solid #2563EB' : '1px solid var(--border-color, #E2E8F0)',
                    background: offeringType === 'service' ? 'rgba(37,99,235,0.03)' : 'var(--card-bg, white)',
                    borderRadius: '16px',
                    padding: '28px 20px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    position: 'relative',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  {offeringType === 'service' && (
                    <div style={{ position: 'absolute', top: '12px', right: '12px', color: '#2563EB' }}>
                      <CheckCircle2 size={20} />
                    </div>
                  )}
                  <div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '800', padding: '4px 12px', borderRadius: '20px', background: '#F0FDF4', color: '#15803D', border: '1px solid #BBF7D0', marginBottom: '14px' }}>
                      Group 2
                    </div>
                    <h3 style={{ fontSize: '17px', fontWeight: '700', color: 'var(--text-title)', margin: '0 0 8px 0' }}>Businesses that Provide Only Services</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5', margin: 0 }}>
                      Consulting, agency, maintenance, clinic, or client services.
                    </p>
                  </div>
                  <div style={{ marginTop: '20px', padding: '7px 10px', background: '#F1F5F9', borderRadius: '8px', fontSize: '11px', color: '#475569', fontWeight: '600' }}>
                    Enables: Services (Purchases & Stock hidden)
                  </div>
                </div>

                {/* Option 3: Product & Service Based Business */}
                <div 
                  onClick={() => setOfferingType('both')}
                  style={{
                    border: offeringType === 'both' ? '2px solid #2563EB' : '1px solid var(--border-color, #E2E8F0)',
                    background: offeringType === 'both' ? 'rgba(37,99,235,0.03)' : 'var(--card-bg, white)',
                    borderRadius: '16px',
                    padding: '28px 20px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    position: 'relative',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  {offeringType === 'both' && (
                    <div style={{ position: 'absolute', top: '12px', right: '12px', color: '#2563EB' }}>
                      <CheckCircle2 size={20} />
                    </div>
                  )}
                  <div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '800', padding: '4px 12px', borderRadius: '20px', background: '#F5F3FF', color: '#6D28D9', border: '1px solid #DDD6FE', marginBottom: '14px' }}>
                      Group 3
                    </div>
                    <h3 style={{ fontSize: '17px', fontWeight: '700', color: 'var(--text-title)', margin: '0 0 8px 0' }}>Businesses that Sell Products & Provide Services</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5', margin: 0 }}>
                      Combined business selling merchandise along with services/repair.
                    </p>
                  </div>
                  <div style={{ marginTop: '20px', padding: '7px 10px', background: '#F1F5F9', borderRadius: '8px', fontSize: '11px', color: '#475569', fontWeight: '600' }}>
                    Enables: Full Suite (Products, Services & Purchases)
                  </div>
                </div>

                {/* Option 4: Institution and Organization */}
                <div 
                  onClick={() => setOfferingType('institution')}
                  style={{
                    border: offeringType === 'institution' ? '2px solid #2563EB' : '1px solid var(--border-color, #E2E8F0)',
                    background: offeringType === 'institution' ? 'rgba(37,99,235,0.03)' : 'var(--card-bg, white)',
                    borderRadius: '16px',
                    padding: '28px 20px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    position: 'relative',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  {offeringType === 'institution' && (
                    <div style={{ position: 'absolute', top: '12px', right: '12px', color: '#2563EB' }}>
                      <CheckCircle2 size={20} />
                    </div>
                  )}
                  <div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '800', padding: '4px 12px', borderRadius: '20px', background: '#FEF3C7', color: '#B45309', border: '1px solid #FDE68A', marginBottom: '14px' }}>
                      Group 4
                    </div>
                    <h3 style={{ fontSize: '17px', fontWeight: '700', color: 'var(--text-title)', margin: '0 0 8px 0' }}>Institutions & Organisations</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5', margin: 0 }}>
                      Schools, colleges, NGOs, trusts, hospitals, societies, or non-profits.
                    </p>
                  </div>
                  <div style={{ marginTop: '20px', padding: '7px 10px', background: '#F1F5F9', borderRadius: '8px', fontSize: '11px', color: '#475569', fontWeight: '600' }}>
                    Enables: Core Suite (Operations, Billing & Admin)
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 3: CATEGORY SELECTION                                                */}
          {/* ========================================================================= */}
          {currentStep === 2 && (
            <div style={{ background: 'var(--card-bg, #FFFFFF)', borderRadius: '20px', border: '1px solid var(--border-color, #E2E8F0)', padding: '36px', boxShadow: '0 4px 16px rgba(0,0,0,0.03)' }}>
              {offeringType === 'product' ? (
                <>
                  <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#EFF6FF', color: '#2563EB', padding: '4px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: '700', marginBottom: '8px' }}>
                        <Building2 size={14} /> Step 3: Product Categories (Multiple Selection)
                      </div>
                      <h2 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--text-title, #0F172A)', margin: '0 0 6px 0' }}>Select Business Categories</h2>
                      <p style={{ fontSize: '14px', color: 'var(--text-secondary, #64748B)', margin: 0 }}>Select all the product categories that apply to your business (multiple selection allowed).</p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '12px', fontWeight: '700', color: '#2563EB', background: '#EFF6FF', padding: '6px 14px', borderRadius: '20px', border: '1px solid #BFDBFE' }}>
                        {selectedProductCategories.length} Selected
                      </span>
                      <button
                        type="button"
                        onClick={handleSelectAllProductCategories}
                        style={{
                          background: 'var(--card-bg, white)',
                          border: '1px solid var(--border-color, #CBD5E1)',
                          padding: '6px 12px',
                          borderRadius: '8px',
                          fontSize: '12px',
                          fontWeight: '600',
                          color: '#475569',
                          cursor: 'pointer',
                          transition: 'all 0.15s'
                        }}
                      >
                        {selectedProductCategories.length === PRODUCT_CATEGORIES.length ? 'Deselect All' : 'Select All'}
                      </button>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px', marginBottom: '18px' }}>
                    {PRODUCT_CATEGORIES.map(cat => {
                      const isSelected = selectedProductCategories.includes(cat.label);
                      return (
                        <div
                          key={cat.id}
                          onClick={() => toggleProductCategory(cat.label)}
                          style={{
                            border: isSelected ? '2px solid #2563EB' : '1px solid var(--border-color, #E2E8F0)',
                            background: isSelected ? '#EFF6FF' : 'var(--card-bg, white)',
                            borderRadius: '14px',
                            padding: '16px 18px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '14px',
                            transition: 'all 0.18s ease',
                            boxShadow: isSelected ? '0 4px 12px rgba(37,99,235,0.08)' : 'none'
                          }}
                        >
                          <div style={{
                            width: '22px',
                            height: '22px',
                            borderRadius: '6px',
                            border: isSelected ? '2px solid #2563EB' : '2px solid #CBD5E1',
                            background: isSelected ? '#2563EB' : 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            marginTop: '2px',
                            transition: 'all 0.15s'
                          }}>
                            {isSelected && <Check size={14} color="white" strokeWidth={3} />}
                          </div>

                          <div style={{ flex: 1 }}>
                            <h4 style={{ fontSize: '15px', fontWeight: '700', color: isSelected ? '#1D4ED8' : 'var(--text-title)', margin: '0 0 4px 0', lineHeight: '1.3' }}>
                              {cat.label}
                            </h4>
                            <p style={{ fontSize: '12px', color: isSelected ? '#475569' : 'var(--text-secondary)', margin: 0, lineHeight: '1.4' }}>
                              {cat.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ padding: '12px 16px', background: '#F8FAFC', borderRadius: '10px', border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#64748B' }}>
                    <CheckCircle2 size={16} color="#2563EB" />
                    <span>Multiple selection enabled: Select one or more categories that apply to your product inventory.</span>
                  </div>
                </>
              ) : offeringType === 'service' ? (
                <>
                  <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#F0FDF4', color: '#16A34A', padding: '4px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: '700', marginBottom: '8px' }}>
                        <Building2 size={14} /> Step 3: Service Categories (Multiple Selection)
                      </div>
                      <h2 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--text-title, #0F172A)', margin: '0 0 6px 0' }}>Select Service Categories</h2>
                      <p style={{ fontSize: '14px', color: 'var(--text-secondary, #64748B)', margin: 0 }}>Select all the service categories that apply to your business (multiple selection allowed).</p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '12px', fontWeight: '700', color: '#16A34A', background: '#F0FDF4', padding: '6px 14px', borderRadius: '20px', border: '1px solid #BBF7D0' }}>
                        {selectedServiceCategories.length} Selected
                      </span>
                      <button
                        type="button"
                        onClick={handleSelectAllServiceCategories}
                        style={{
                          background: 'var(--card-bg, white)',
                          border: '1px solid var(--border-color, #CBD5E1)',
                          padding: '6px 12px',
                          borderRadius: '8px',
                          fontSize: '12px',
                          fontWeight: '600',
                          color: '#475569',
                          cursor: 'pointer',
                          transition: 'all 0.15s'
                        }}
                      >
                        {selectedServiceCategories.length === SERVICE_CATEGORIES.length ? 'Deselect All' : 'Select All'}
                      </button>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px', marginBottom: '18px' }}>
                    {SERVICE_CATEGORIES.map(cat => {
                      const isSelected = selectedServiceCategories.includes(cat.label);
                      return (
                        <div
                          key={cat.id}
                          onClick={() => toggleServiceCategory(cat.label)}
                          style={{
                            border: isSelected ? '2px solid #16A34A' : '1px solid var(--border-color, #E2E8F0)',
                            background: isSelected ? '#F0FDF4' : 'var(--card-bg, white)',
                            borderRadius: '14px',
                            padding: '16px 18px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '14px',
                            transition: 'all 0.18s ease',
                            boxShadow: isSelected ? '0 4px 12px rgba(22,163,74,0.08)' : 'none'
                          }}
                        >
                          <div style={{
                            width: '22px',
                            height: '22px',
                            borderRadius: '6px',
                            border: isSelected ? '2px solid #16A34A' : '2px solid #CBD5E1',
                            background: isSelected ? '#16A34A' : 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            marginTop: '2px',
                            transition: 'all 0.15s'
                          }}>
                            {isSelected && <Check size={14} color="white" strokeWidth={3} />}
                          </div>

                          <div style={{ flex: 1 }}>
                            <h4 style={{ fontSize: '15px', fontWeight: '700', color: isSelected ? '#15803D' : 'var(--text-title)', margin: '0 0 4px 0', lineHeight: '1.3' }}>
                              {cat.label}
                            </h4>
                            <p style={{ fontSize: '12px', color: isSelected ? '#475569' : 'var(--text-secondary)', margin: 0, lineHeight: '1.4' }}>
                              {cat.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ padding: '12px 16px', background: '#F8FAFC', borderRadius: '10px', border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#64748B' }}>
                    <CheckCircle2 size={16} color="#16A34A" />
                    <span>Multiple selection enabled: Select one or more categories that apply to your service portfolio.</span>
                  </div>
                </>
              ) : offeringType === 'both' ? (
                <>
                  <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#F5F3FF', color: '#7C3AED', padding: '4px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: '700', marginBottom: '8px' }}>
                        <Building2 size={14} /> Step 3: Product & Service Categories (Multiple Selection)
                      </div>
                      <h2 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--text-title, #0F172A)', margin: '0 0 6px 0' }}>Select Business Categories</h2>
                      <p style={{ fontSize: '14px', color: 'var(--text-secondary, #64748B)', margin: 0 }}>Select all the product & service categories that apply to your business (multiple selection allowed).</p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '12px', fontWeight: '700', color: '#7C3AED', background: '#F5F3FF', padding: '6px 14px', borderRadius: '20px', border: '1px solid #DDD6FE' }}>
                        {selectedBothCategories.length} Selected
                      </span>
                      <button
                        type="button"
                        onClick={handleSelectAllBothCategories}
                        style={{
                          background: 'var(--card-bg, white)',
                          border: '1px solid var(--border-color, #CBD5E1)',
                          padding: '6px 12px',
                          borderRadius: '8px',
                          fontSize: '12px',
                          fontWeight: '600',
                          color: '#475569',
                          cursor: 'pointer',
                          transition: 'all 0.15s'
                        }}
                      >
                        {selectedBothCategories.length === BOTH_CATEGORIES.length ? 'Deselect All' : 'Select All'}
                      </button>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px', marginBottom: '18px' }}>
                    {BOTH_CATEGORIES.map(cat => {
                      const isSelected = selectedBothCategories.includes(cat.label);
                      return (
                        <div
                          key={cat.id}
                          onClick={() => toggleBothCategory(cat.label)}
                          style={{
                            border: isSelected ? '2px solid #7C3AED' : '1px solid var(--border-color, #E2E8F0)',
                            background: isSelected ? '#F5F3FF' : 'var(--card-bg, white)',
                            borderRadius: '14px',
                            padding: '16px 18px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '14px',
                            transition: 'all 0.18s ease',
                            boxShadow: isSelected ? '0 4px 12px rgba(124,58,237,0.08)' : 'none'
                          }}
                        >
                          <div style={{
                            width: '22px',
                            height: '22px',
                            borderRadius: '6px',
                            border: isSelected ? '2px solid #7C3AED' : '2px solid #CBD5E1',
                            background: isSelected ? '#7C3AED' : 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            marginTop: '2px',
                            transition: 'all 0.15s'
                          }}>
                            {isSelected && <Check size={14} color="white" strokeWidth={3} />}
                          </div>

                          <div style={{ flex: 1 }}>
                            <h4 style={{ fontSize: '15px', fontWeight: '700', color: isSelected ? '#6D28D9' : 'var(--text-title)', margin: '0 0 4px 0', lineHeight: '1.3' }}>
                              {cat.label}
                            </h4>
                            <p style={{ fontSize: '12px', color: isSelected ? '#475569' : 'var(--text-secondary)', margin: 0, lineHeight: '1.4' }}>
                              {cat.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ padding: '12px 16px', background: '#F8FAFC', borderRadius: '10px', border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#64748B' }}>
                    <CheckCircle2 size={16} color="#7C3AED" />
                    <span>Multiple selection enabled: Select one or more categories that apply to your combined product & service business.</span>
                  </div>
                </>
              ) : offeringType === 'institution' ? (
                <>
                  <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#FEF3C7', color: '#B45309', padding: '4px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: '700', marginBottom: '8px' }}>
                        <Landmark size={14} /> Step 3: Institution & Organization Categories (Multiple Selection)
                      </div>
                      <h2 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--text-title, #0F172A)', margin: '0 0 6px 0' }}>Select Business Categories</h2>
                      <p style={{ fontSize: '14px', color: 'var(--text-secondary, #64748B)', margin: 0 }}>Select all the institution and organization categories that apply to your entity (multiple selection allowed).</p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '12px', fontWeight: '700', color: '#B45309', background: '#FEF3C7', padding: '6px 14px', borderRadius: '20px', border: '1px solid #FDE68A' }}>
                        {selectedInstitutionCategories.length} Selected
                      </span>
                      <button
                        type="button"
                        onClick={handleSelectAllInstitutionCategories}
                        style={{
                          background: 'var(--card-bg, white)',
                          border: '1px solid var(--border-color, #CBD5E1)',
                          padding: '6px 12px',
                          borderRadius: '8px',
                          fontSize: '12px',
                          fontWeight: '600',
                          color: '#475569',
                          cursor: 'pointer',
                          transition: 'all 0.15s'
                        }}
                      >
                        {selectedInstitutionCategories.length === INSTITUTION_CATEGORIES.length ? 'Deselect All' : 'Select All'}
                      </button>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px', marginBottom: '18px' }}>
                    {INSTITUTION_CATEGORIES.map(cat => {
                      const isSelected = selectedInstitutionCategories.includes(cat.label);
                      return (
                        <div
                          key={cat.id}
                          onClick={() => toggleInstitutionCategory(cat.label)}
                          style={{
                            border: isSelected ? '2px solid #D97706' : '1px solid var(--border-color, #E2E8F0)',
                            background: isSelected ? '#FFFBEB' : 'var(--card-bg, white)',
                            borderRadius: '14px',
                            padding: '16px 18px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '14px',
                            transition: 'all 0.18s ease',
                            boxShadow: isSelected ? '0 4px 12px rgba(217,119,6,0.08)' : 'none'
                          }}
                        >
                          <div style={{
                            width: '22px',
                            height: '22px',
                            borderRadius: '6px',
                            border: isSelected ? '2px solid #D97706' : '2px solid #CBD5E1',
                            background: isSelected ? '#D97706' : 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            marginTop: '2px',
                            transition: 'all 0.15s'
                          }}>
                            {isSelected && <Check size={14} color="white" strokeWidth={3} />}
                          </div>

                          <div style={{ flex: 1 }}>
                            <h4 style={{ fontSize: '15px', fontWeight: '700', color: isSelected ? '#B45309' : 'var(--text-title)', margin: '0 0 4px 0', lineHeight: '1.3' }}>
                              {cat.label}
                            </h4>
                            <p style={{ fontSize: '12px', color: isSelected ? '#475569' : 'var(--text-secondary)', margin: 0, lineHeight: '1.4' }}>
                              {cat.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ padding: '12px 16px', background: '#F8FAFC', borderRadius: '10px', border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#64748B' }}>
                    <CheckCircle2 size={16} color="#D97706" />
                    <span>Multiple selection enabled: Select one or more categories that apply to your institution or organization.</span>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ marginBottom: '28px' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#EFF6FF', color: '#2563EB', padding: '4px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: '700', marginBottom: '8px' }}>
                      <Building2 size={14} /> Step 3: Operational Model
                    </div>
                    <h2 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--text-title, #0F172A)', margin: '0 0 6px 0' }}>Select Business Category</h2>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary, #64748B)', margin: 0 }}>How does your organization operate in the supply chain?</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
                    {BUSINESS_CATEGORIES.map(cat => {
                      const isSelected = category === cat.id;
                      return (
                        <div
                          key={cat.id}
                          onClick={() => setCategory(cat.id)}
                          style={{
                            border: isSelected ? '2px solid #2563EB' : '1px solid var(--border-color, #E2E8F0)',
                            background: isSelected ? 'rgba(37,99,235,0.03)' : 'var(--card-bg, white)',
                            borderRadius: '14px',
                            padding: '18px 20px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            transition: 'all 0.2s'
                          }}
                        >
                          <div>
                            <h4 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-title)', margin: '0 0 4px 0' }}>{cat.label}</h4>
                            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>{cat.desc}</p>
                          </div>
                          <div style={{
                            width: '22px',
                            height: '22px',
                            borderRadius: '50%',
                            border: isSelected ? '6px solid #2563EB' : '2px solid #CBD5E1',
                            background: 'white'
                          }}></div>
                        </div>
                      );
                    })}
                  </div>

                  {category === 'others' && (
                    <div style={{ marginTop: '16px', padding: '16px', background: '#F8FAFC', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                      <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--text-title)', marginBottom: '6px' }}>
                        Specify Your Business Category <span style={{ color: '#EF4444' }}>*</span>
                      </label>
                      <input 
                        type="text" 
                        placeholder="e.g. Research & Development / Specialized Fabrication" 
                        value={customCategory}
                        onChange={(e) => setCustomCategory(e.target.value)}
                        style={{ width: '100%', padding: '11px 14px', borderRadius: '8px', border: '1px solid var(--border-color, #E2E8F0)', background: 'white', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                      />
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 4: SUB-CATEGORY SELECTION                                            */}
          {/* ========================================================================= */}
          {currentStep === 3 && (
            <div style={{ background: 'var(--card-bg, #FFFFFF)', borderRadius: '20px', border: '1px solid var(--border-color, #E2E8F0)', padding: '36px', boxShadow: '0 4px 16px rgba(0,0,0,0.03)' }}>
              <div style={{ marginBottom: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#EFF6FF', color: '#2563EB', padding: '4px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: '700', marginBottom: '8px' }}>
                    <Sparkles size={14} /> Step 4: Industry Specialization
                  </div>
                  <h2 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--text-title, #0F172A)', margin: '0 0 6px 0' }}>Select Industry Sub-Category</h2>
                  <p style={{ fontSize: '14px', color: 'var(--text-secondary, #64748B)', margin: 0 }}>
                    {activeStep3Cats.length > 0 
                      ? `Select the specific sub-categories for your chosen ${activeStep3Cats.length === 1 ? 'category' : 'categories'}.`
                      : 'This tunes your default tax codes, invoice formats, and measurement units.'}
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '12px', fontWeight: '700', color: '#2563EB', background: '#EFF6FF', padding: '6px 14px', borderRadius: '20px', border: '1px solid #BFDBFE' }}>
                    {selectedSubCategories.length} Selected
                  </span>
                  <button
                    type="button"
                    onClick={handleSelectAllSubCategories}
                    style={{
                      background: 'var(--card-bg, white)',
                      border: '1px solid var(--border-color, #CBD5E1)',
                      padding: '6px 12px',
                      borderRadius: '8px',
                      fontSize: '12px',
                      fontWeight: '600',
                      color: '#475569',
                      cursor: 'pointer',
                      transition: 'all 0.15s'
                    }}
                  >
                    {availableSubCategories.all.length > 0 && availableSubCategories.all.every(s => selectedSubCategories.includes(s))
                      ? 'Deselect All'
                      : 'Select All'}
                  </button>
                </div>
              </div>

              {/* Sub-Categories Grouped by Category */}
              {Object.entries(availableSubCategories.grouped).map(([categoryTitle, subs]) => (
                <div key={categoryTitle} style={{ marginBottom: '28px' }}>
                  {/* Category Title Header */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 18px',
                    background: '#F8FAFC',
                    borderRadius: '12px',
                    border: '1px solid #E2E8F0',
                    marginBottom: '14px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB' }}>
                        <Building2 size={16} />
                      </div>
                      <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0F172A', margin: 0 }}>
                        {categoryTitle}
                      </h3>
                    </div>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#2563EB', background: '#EFF6FF', padding: '3px 10px', borderRadius: '12px', border: '1px solid #BFDBFE' }}>
                      {subs.length} sub-categories
                    </span>
                  </div>

                  {/* Grid of Sub-Categories for this Category */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '10px' }}>
                    {subs.map(sub => {
                      const isSelected = selectedSubCategories.includes(sub) || subCategory === sub || (typeof subCategory === 'string' && subCategory.split(',').map(s => s.trim()).includes(sub));
                      return (
                        <div
                          key={sub}
                          onClick={() => toggleSubCategory(sub)}
                          style={{
                            border: isSelected ? '2px solid #2563EB' : '1px solid var(--border-color, #E2E8F0)',
                            background: isSelected ? '#EFF6FF' : 'var(--card-bg, white)',
                            borderRadius: '12px',
                            padding: '12px 14px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            fontSize: '13px',
                            fontWeight: isSelected ? '700' : '500',
                            color: isSelected ? '#1D4ED8' : 'var(--text-title)',
                            transition: 'all 0.15s',
                            boxShadow: isSelected ? '0 2px 8px rgba(37,99,235,0.08)' : 'none'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{
                              width: '18px',
                              height: '18px',
                              borderRadius: '5px',
                              border: isSelected ? '2px solid #2563EB' : '2px solid #CBD5E1',
                              background: isSelected ? '#2563EB' : 'white',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0
                            }}>
                              {isSelected && <Check size={12} color="white" strokeWidth={3} />}
                            </div>
                            <span>{sub}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 5: DOCUMENTATIONS                                                    */}
          {/* ========================================================================= */}
          {currentStep === 4 && (
            <div style={{ background: 'var(--card-bg, #FFFFFF)', borderRadius: '20px', border: '1px solid var(--border-color, #E2E8F0)', padding: '36px', boxShadow: '0 4px 16px rgba(0,0,0,0.03)' }}>
              <div style={{ marginBottom: '28px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#EFF6FF', color: '#2563EB', padding: '4px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: '700', marginBottom: '8px' }}>
                  <FileText size={14} /> Step 5: Statutory Compliance
                </div>
                <h2 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--text-title, #0F172A)', margin: '0 0 6px 0' }}>Business Documentations</h2>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary, #64748B)', margin: 0 }}>
                  Enter your official numbers and attach documents. PAN Card is mandatory; other documents can be uploaded now or later in Settings.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '24px' }}>
                {/* 1. PAN Card */}
                <div style={{ padding: '20px', borderRadius: '14px', border: !documents.panFileUrl && error ? '1.5px solid #EF4444' : '1px solid var(--border-color, #E2E8F0)', background: 'var(--bg-color, #F8FAFC)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontWeight: '700', fontSize: '15px', color: 'var(--text-title)' }}>1. Business / Proprietor PAN Card</span>
                      <span style={{ fontSize: '11px', fontWeight: '700', background: '#EFF6FF', color: '#2563EB', padding: '2px 8px', borderRadius: '12px' }}>Mandatory</span>
                    </div>
                    {documents.panFileUrl ? (
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#16A34A', fontWeight: '600', background: '#F0FDF4', padding: '3px 10px', borderRadius: '8px', border: '1px solid #BBF7D0' }}>
                        <CheckCircle2 size={13} /> Attached: {documents.panFileName || uploadedFiles.pan || 'PAN Document'}
                        <a href={documents.panFileUrl} target="_blank" rel="noreferrer" style={{ color: '#2563EB', textDecoration: 'underline', marginLeft: '6px', fontSize: '11px', fontWeight: '600' }}>View</a>
                      </div>
                    ) : (
                      <span style={{ fontSize: '11px', fontWeight: '700', color: '#DC2626', background: '#FEF2F2', padding: '2px 8px', borderRadius: '12px', border: '1px solid #FECACA' }}>
                        * File Upload Required
                      </span>
                    )}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                        Registration / Card Number <span style={{ color: '#EF4444' }}>*</span>
                      </label>
                      <input 
                        type="text" 
                        placeholder="e.g. ABCDE1234F" 
                        maxLength={10}
                        value={documents.pan}
                        onChange={(e) => setDocuments({ ...documents, pan: e.target.value.toUpperCase() })}
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', background: 'white', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>Type</label>
                      <select
                        value={documents.panType || 'ID Card'}
                        onChange={(e) => setDocuments({ ...documents, panType: e.target.value })}
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', background: 'white', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                      >
                        <option value="ID Card">ID Card</option>
                        <option value="Certificate">Certificate</option>
                        <option value="Registration">Registration</option>
                        <option value="License">License</option>
                        <option value="Contract">Contract</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>Expiry Date (Optional)</label>
                      <input 
                        type="date"
                        value={documents.panExpiryDate || ''}
                        onChange={(e) => setDocuments({ ...documents, panExpiryDate: e.target.value })}
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', background: 'white', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>
                        Upload Document <span style={{ color: '#EF4444' }}>*</span>
                      </label>
                      <label style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        gap: '6px', 
                        padding: '10px 14px', 
                        background: documents.panFileUrl ? '#F0FDF4' : 'white', 
                        border: documents.panFileUrl ? '1.5px solid #86EFAC' : (error && !documents.panFileUrl ? '1.5px solid #EF4444' : '1px solid #CBD5E1'), 
                        borderRadius: '8px', 
                        cursor: uploadingDocKey === 'pan' ? 'not-allowed' : 'pointer', 
                        fontSize: '13px', 
                        fontWeight: '600', 
                        color: documents.panFileUrl ? '#16A34A' : '#475569', 
                        height: '42px', 
                        boxSizing: 'border-box' 
                      }}>
                        {uploadingDocKey === 'pan' ? (
                          <><Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} /> Uploading...</>
                        ) : documents.panFileUrl ? (
                          <><CheckCircle2 size={14} color="#16A34A" /> Attached (Click to Replace)</>
                        ) : (
                          <><Upload size={14} color="#2563EB" /> Upload Document *</>
                        )}
                        <input type="file" accept=".pdf,image/*,.doc,.docx" disabled={uploadingDocKey === 'pan'} onChange={(e) => handleOnboardingFileUpload('pan', e)} style={{ display: 'none' }} />
                      </label>
                    </div>
                  </div>
                </div>

                {/* 2. GSTIN Certificate */}
                <div style={{ padding: '20px', borderRadius: '14px', border: '1px solid var(--border-color, #E2E8F0)', background: 'var(--bg-color, #F8FAFC)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontWeight: '700', fontSize: '15px', color: 'var(--text-title)' }}>2. GSTIN Certificate</span>
                      <span style={{ fontSize: '11px', fontWeight: '600', background: '#F1F5F9', color: '#64748B', padding: '2px 8px', borderRadius: '12px' }}>Optional</span>
                    </div>
                    {documents.gstinFileUrl && (
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#16A34A', fontWeight: '600', background: '#F0FDF4', padding: '3px 10px', borderRadius: '8px', border: '1px solid #BBF7D0' }}>
                        <CheckCircle2 size={13} /> Attached: {documents.gstinFileName || uploadedFiles.gstin || 'GSTIN Document'}
                        <a href={documents.gstinFileUrl} target="_blank" rel="noreferrer" style={{ color: '#2563EB', textDecoration: 'underline', marginLeft: '6px', fontSize: '11px', fontWeight: '600' }}>View</a>
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>Registration / GSTIN Number</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 29ABCDE1234F1Z5" 
                        maxLength={15}
                        value={documents.gstin}
                        onChange={(e) => setDocuments({ ...documents, gstin: e.target.value.toUpperCase() })}
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', background: 'white', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>Type</label>
                      <select
                        value={documents.gstinType || 'Certificate'}
                        onChange={(e) => setDocuments({ ...documents, gstinType: e.target.value })}
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', background: 'white', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                      >
                        <option value="Certificate">Certificate</option>
                        <option value="Registration">Registration</option>
                        <option value="Tax Document">Tax Document</option>
                        <option value="License">License</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>Expiry Date (Optional)</label>
                      <input 
                        type="date"
                        value={documents.gstinExpiryDate || ''}
                        onChange={(e) => setDocuments({ ...documents, gstinExpiryDate: e.target.value })}
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', background: 'white', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>Upload Document</label>
                      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '10px 14px', background: 'white', border: '1px solid #CBD5E1', borderRadius: '8px', cursor: uploadingDocKey === 'gstin' ? 'not-allowed' : 'pointer', fontSize: '13px', fontWeight: '600', color: '#475569', height: '42px', boxSizing: 'border-box' }}>
                        {uploadingDocKey === 'gstin' ? (
                          <><Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} /> Uploading...</>
                        ) : (
                          <><Upload size={14} color="#2563EB" /> {documents.gstinFileUrl ? 'Change File' : 'Upload Document'}</>
                        )}
                        <input type="file" accept=".pdf,image/*,.doc,.docx" disabled={uploadingDocKey === 'gstin'} onChange={(e) => handleOnboardingFileUpload('gstin', e)} style={{ display: 'none' }} />
                      </label>
                    </div>
                  </div>
                </div>

                {/* 3. MSME / Udyam */}
                <div style={{ padding: '20px', borderRadius: '14px', border: '1px solid var(--border-color, #E2E8F0)', background: 'var(--bg-color, #F8FAFC)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontWeight: '700', fontSize: '15px', color: 'var(--text-title)' }}>3. MSME / Udyam Registration</span>
                      <span style={{ fontSize: '11px', fontWeight: '600', background: '#F1F5F9', color: '#64748B', padding: '2px 8px', borderRadius: '12px' }}>Optional</span>
                    </div>
                    {documents.msmeFileUrl && (
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#16A34A', fontWeight: '600', background: '#F0FDF4', padding: '3px 10px', borderRadius: '8px', border: '1px solid #BBF7D0' }}>
                        <CheckCircle2 size={13} /> Attached: {documents.msmeFileName || uploadedFiles.msme || 'MSME Document'}
                        <a href={documents.msmeFileUrl} target="_blank" rel="noreferrer" style={{ color: '#2563EB', textDecoration: 'underline', marginLeft: '6px', fontSize: '11px', fontWeight: '600' }}>View</a>
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>Registration Number</label>
                      <input 
                        type="text" 
                        placeholder="e.g. UDYAM-KR-03-0012345" 
                        value={documents.msme}
                        onChange={(e) => setDocuments({ ...documents, msme: e.target.value.toUpperCase() })}
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', background: 'white', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>Type</label>
                      <select
                        value={documents.msmeType || 'Registration'}
                        onChange={(e) => setDocuments({ ...documents, msmeType: e.target.value })}
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', background: 'white', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                      >
                        <option value="Registration">Registration</option>
                        <option value="Certificate">Certificate</option>
                        <option value="License">License</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>Expiry Date (Optional)</label>
                      <input 
                        type="date"
                        value={documents.msmeExpiryDate || ''}
                        onChange={(e) => setDocuments({ ...documents, msmeExpiryDate: e.target.value })}
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', background: 'white', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>Upload Document</label>
                      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '10px 14px', background: 'white', border: '1px solid #CBD5E1', borderRadius: '8px', cursor: uploadingDocKey === 'msme' ? 'not-allowed' : 'pointer', fontSize: '13px', fontWeight: '600', color: '#475569', height: '42px', boxSizing: 'border-box' }}>
                        {uploadingDocKey === 'msme' ? (
                          <><Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} /> Uploading...</>
                        ) : (
                          <><Upload size={14} color="#2563EB" /> {documents.msmeFileUrl ? 'Change File' : 'Upload Document'}</>
                        )}
                        <input type="file" accept=".pdf,image/*,.doc,.docx" disabled={uploadingDocKey === 'msme'} onChange={(e) => handleOnboardingFileUpload('msme', e)} style={{ display: 'none' }} />
                      </label>
                    </div>
                  </div>
                </div>

                {/* 4. Food License (FSSAI) */}
                <div style={{ padding: '20px', borderRadius: '14px', border: '1px solid var(--border-color, #E2E8F0)', background: 'var(--bg-color, #F8FAFC)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontWeight: '700', fontSize: '15px', color: 'var(--text-title)' }}>4. Food License (FSSAI)</span>
                      <span style={{ fontSize: '11px', fontWeight: '600', background: '#F1F5F9', color: '#64748B', padding: '2px 8px', borderRadius: '12px' }}>Optional</span>
                    </div>
                    {documents.fssaiFileUrl && (
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#16A34A', fontWeight: '600', background: '#F0FDF4', padding: '3px 10px', borderRadius: '8px', border: '1px solid #BBF7D0' }}>
                        <CheckCircle2 size={13} /> Attached: {documents.fssaiFileName || uploadedFiles.fssai || 'FSSAI Document'}
                        <a href={documents.fssaiFileUrl} target="_blank" rel="noreferrer" style={{ color: '#2563EB', textDecoration: 'underline', marginLeft: '6px', fontSize: '11px', fontWeight: '600' }}>View</a>
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>License / Card Number</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 10019043000000" 
                        maxLength={14}
                        value={documents.fssai}
                        onChange={(e) => setDocuments({ ...documents, fssai: e.target.value })}
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', background: 'white', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>Type</label>
                      <select
                        value={documents.fssaiType || 'License'}
                        onChange={(e) => setDocuments({ ...documents, fssaiType: e.target.value })}
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', background: 'white', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                      >
                        <option value="License">License</option>
                        <option value="Registration">Registration</option>
                        <option value="Certificate">Certificate</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>Expiry Date (Optional)</label>
                      <input 
                        type="date"
                        value={documents.fssaiExpiryDate || ''}
                        onChange={(e) => setDocuments({ ...documents, fssaiExpiryDate: e.target.value })}
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', background: 'white', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>Upload Document</label>
                      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '10px 14px', background: 'white', border: '1px solid #CBD5E1', borderRadius: '8px', cursor: uploadingDocKey === 'fssai' ? 'not-allowed' : 'pointer', fontSize: '13px', fontWeight: '600', color: '#475569', height: '42px', boxSizing: 'border-box' }}>
                        {uploadingDocKey === 'fssai' ? (
                          <><Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} /> Uploading...</>
                        ) : (
                          <><Upload size={14} color="#2563EB" /> {documents.fssaiFileUrl ? 'Change File' : 'Upload Document'}</>
                        )}
                        <input type="file" accept=".pdf,image/*,.doc,.docx" disabled={uploadingDocKey === 'fssai'} onChange={(e) => handleOnboardingFileUpload('fssai', e)} style={{ display: 'none' }} />
                      </label>
                    </div>
                  </div>
                </div>

                {/* 5+. Custom / Additional Documents */}
                {customDocuments.map((doc, index) => (
                  <div 
                    key={doc.id} 
                    style={{ 
                      padding: '20px', 
                      borderRadius: '14px', 
                      border: '1px solid var(--border-color, #E2E8F0)', 
                      background: 'var(--bg-color, #F8FAFC)' 
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                      <span style={{ fontWeight: '700', fontSize: '15px', color: 'var(--text-title)' }}>
                        {4 + index + 1}. {doc.name.trim() ? doc.name : `Additional Document #${index + 1}`}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {doc.fileUrl && (
                          <span style={{ fontSize: '12px', color: '#16A34A', fontWeight: '600', background: '#F0FDF4', padding: '3px 10px', borderRadius: '8px', border: '1px solid #BBF7D0', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                            <CheckCircle2 size={13} /> {doc.fileName || 'Attached'}
                            <a href={doc.fileUrl} target="_blank" rel="noreferrer" style={{ color: '#2563EB', textDecoration: 'underline', marginLeft: '4px', fontSize: '11px', fontWeight: '600' }}>View</a>
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => handleRemoveCustomDoc(doc.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#EF4444',
                            cursor: 'pointer',
                            padding: '4px 8px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            fontSize: '12px',
                            fontWeight: '600',
                            borderRadius: '6px'
                          }}
                          title="Remove document"
                        >
                          <Trash2 size={15} /> Remove
                        </button>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>Document Title</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Trade License, Fire NOC, Partnership Deed" 
                          value={doc.name}
                          onChange={(e) => updateCustomDoc(doc.id, 'name', e.target.value)}
                          style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', background: 'white', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>Type</label>
                        <select
                          value={doc.type || 'Registration'}
                          onChange={(e) => updateCustomDoc(doc.id, 'type', e.target.value)}
                          style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', background: 'white', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                        >
                          <option value="Contract">Contract</option>
                          <option value="Invoice">Invoice</option>
                          <option value="Receipt">Receipt</option>
                          <option value="Certificate">Certificate</option>
                          <option value="Registration">Registration</option>
                          <option value="License">License</option>
                          <option value="ID Card">ID Card</option>
                          <option value="Report">Report</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>Registration / Card Number</label>
                        <input 
                          type="text" 
                          placeholder="Registration / Certificate / Card Number" 
                          value={doc.number}
                          onChange={(e) => updateCustomDoc(doc.id, 'number', e.target.value)}
                          style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', background: 'white', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>Expiry Date (Optional)</label>
                        <input 
                          type="date" 
                          value={doc.expiryDate || ''}
                          onChange={(e) => updateCustomDoc(doc.id, 'expiryDate', e.target.value)}
                          style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', background: 'white', color: 'var(--text-title)', outline: 'none', fontSize: '14px', boxSizing: 'border-box' }}
                        />
                      </div>
                      <div style={{ gridColumn: '1 / -1' }}>
                        <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748B', marginBottom: '4px', textTransform: 'uppercase' }}>Upload Document</label>
                        <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '10px 14px', background: 'white', border: '1px solid #CBD5E1', borderRadius: '8px', cursor: uploadingDocKey === String(doc.id) ? 'not-allowed' : 'pointer', fontSize: '13px', fontWeight: '600', color: '#475569', height: '42px', boxSizing: 'border-box' }}>
                          {uploadingDocKey === String(doc.id) ? (
                            <><Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} /> Uploading...</>
                          ) : (
                            <><Upload size={14} color="#2563EB" /> {doc.fileUrl ? 'Change Document File' : 'Upload Document File'}</>
                          )}
                          <input type="file" accept=".pdf,image/*,.doc,.docx" disabled={uploadingDocKey === String(doc.id)} onChange={(e) => handleOnboardingFileUpload(doc.id, e, true)} style={{ display: 'none' }} />
                        </label>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Add New Document Action Button */}
                <button
                  type="button"
                  onClick={handleAddCustomDoc}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    padding: '14px 20px',
                    borderRadius: '12px',
                    border: '2px dashed #2563EB',
                    background: 'rgba(37,99,235,0.03)',
                    color: '#2563EB',
                    fontSize: '14px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    width: '100%',
                    transition: 'background 0.15s ease'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.background = 'rgba(37,99,235,0.08)'}
                  onMouseOut={(e) => e.currentTarget.style.background = 'rgba(37,99,235,0.03)'}
                >
                  <Plus size={18} /> Add New Document (Title, Type, Number & Upload)
                </button>
              </div>

              <div style={{ textAlign: 'center', color: '#64748B', fontSize: '13px' }}>
                Tip: You can proceed now and update your documents anytime from <strong>Settings & Compliance</strong>.
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 6: PLAN SELECTION & PAYMENT (Only for new registrations who haven't paid) */}
          {/* ========================================================================= */}
          {!isAlreadyPaid && currentStep === 5 && (
            <div style={{ background: 'var(--card-bg, #FFFFFF)', borderRadius: '20px', border: '1px solid var(--border-color, #E2E8F0)', padding: '36px', boxShadow: '0 4px 16px rgba(0,0,0,0.03)' }}>
              <div style={{ marginBottom: '24px', textAlign: 'center' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#EFF6FF', color: '#2563EB', padding: '4px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: '700', marginBottom: '8px' }}>
                  <ShieldCheck size={14} /> Final Step: Workspace Activation
                </div>
                <h2 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--text-title, #0F172A)', margin: '0 0 6px 0' }}>Select Plan & Complete Payment</h2>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary, #64748B)', margin: 0 }}>Choose your tier and pay via instant UPI QR code or online checkout.</p>

                {/* Billing Cycle Switch */}
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'var(--bg-color, #F1F5F9)', padding: '4px', borderRadius: '24px', marginTop: '18px' }}>
                  <button
                    onClick={() => setBillingCycle('Monthly')}
                    style={{
                      border: 'none',
                      background: billingCycle === 'Monthly' ? '#2563EB' : 'transparent',
                      color: billingCycle === 'Monthly' ? 'white' : 'var(--text-secondary)',
                      padding: '6px 16px',
                      borderRadius: '20px',
                      fontWeight: '600',
                      fontSize: '13px',
                      cursor: 'pointer'
                    }}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setBillingCycle('Annual')}
                    style={{
                      border: 'none',
                      background: billingCycle === 'Annual' ? '#2563EB' : 'transparent',
                      color: billingCycle === 'Annual' ? 'white' : 'var(--text-secondary)',
                      padding: '6px 16px',
                      borderRadius: '20px',
                      fontWeight: '600',
                      fontSize: '13px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    Annual Billing
                    {(() => {
                      const maxDiscount = Math.max(0, ...pricingPlans.map(p => Number(p.annualDiscountPercent || 0)));
                      return maxDiscount > 0 ? (
                        <span style={{ background: '#10B981', color: 'white', fontSize: '10px', padding: '1px 6px', borderRadius: '8px', fontWeight: '700' }}>
                          Save up to {maxDiscount}%
                        </span>
                      ) : (
                        <span style={{ background: '#64748B', color: 'white', fontSize: '10px', padding: '1px 6px', borderRadius: '8px', fontWeight: '600' }}>
                          12 Months
                        </span>
                      );
                    })()}
                  </button>
                </div>
              </div>

              {/* Plans Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px', marginBottom: '24px' }}>
                {defaultPlans.map(plan => {
                  const details = getPlanDetails(plan.title);
                  const isSelected = selectedPlanId === plan.title;
                  return (
                    <div
                      key={plan.title}
                      onClick={() => setSelectedPlanId(plan.title)}
                      style={{
                        border: isSelected ? '2px solid #2563EB' : '1px solid var(--border-color, #E2E8F0)',
                        background: isSelected ? 'rgba(37,99,235,0.04)' : 'var(--card-bg, white)',
                        borderRadius: '14px',
                        padding: '18px 16px',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        transition: 'all 0.15s',
                        position: 'relative'
                      }}
                    >
                      {isSelected && (
                        <div style={{ position: 'absolute', top: '10px', right: '10px', color: '#2563EB' }}>
                          <CheckCircle2 size={18} />
                        </div>
                      )}
                      <div>
                        <div style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '4px' }}>
                          {plan.title.replace('Type ', 'Tier ')}
                        </div>
                        {billingCycle === 'Annual' ? (
                          <div>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', flexWrap: 'wrap' }}>
                              <span style={{ fontSize: '20px', fontWeight: '800', color: '#2563EB' }}>
                                ₹{details.amount.toLocaleString()}
                              </span>
                              <span style={{ fontSize: '11px', color: '#64748B', fontWeight: 'normal' }}>/yr</span>
                              {details.discountPercent > 0 && (
                                <span style={{ fontSize: '12px', color: '#94A3B8', textDecoration: 'line-through' }}>
                                  ₹{details.fullAnnual.toLocaleString()}
                                </span>
                              )}
                            </div>
                            {details.discountPercent > 0 ? (
                              <div style={{ marginTop: '4px', display: 'flex', gap: '4px', alignItems: 'center', flexWrap: 'wrap' }}>
                                <span style={{ background: '#DCFCE7', color: '#16A34A', fontSize: '10px', fontWeight: '700', padding: '1px 6px', borderRadius: '4px' }}>
                                  {details.discountPercent}% OFF
                                </span>
                                <span style={{ fontSize: '10px', color: '#64748B' }}>
                                  (₹{Math.round(details.amount / 12).toLocaleString()}/mo)
                                </span>
                              </div>
                            ) : (
                              <div style={{ fontSize: '10px', color: '#64748B', marginTop: '3px' }}>
                                Full annual (₹{details.monthlyAmount.toLocaleString()}/mo)
                              </div>
                            )}
                          </div>
                        ) : (
                          <div style={{ fontSize: '22px', fontWeight: '800', color: '#2563EB', marginBottom: '4px' }}>
                            ₹{details.amount.toLocaleString()}
                            <span style={{ fontSize: '12px', color: '#64748B', fontWeight: 'normal' }}>/mo</span>
                          </div>
                        )}
                      </div>
                      <p style={{ fontSize: '11px', color: 'var(--text-secondary)', margin: '8px 0 0 0', lineHeight: '1.4' }}>
                        {details.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Order Breakdown / Billing Summary */}
              {activePlan ? (
                <div style={{ 
                  background: '#F8FAFC', 
                  border: '1px solid #E2E8F0', 
                  borderRadius: '14px', 
                  padding: '16px 20px', 
                  marginBottom: '28px' 
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', paddingBottom: '10px', borderBottom: '1px solid #E2E8F0' }}>
                    <div>
                      <span style={{ fontSize: '14px', fontWeight: '700', color: '#1E293B' }}>{activePlan.title}</span>
                      <span style={{ fontSize: '12px', color: '#64748B', marginLeft: '8px' }}>
                        ({billingCycle === 'Annual' ? 'Annual Subscription • 12 Months' : 'Monthly Subscription • 1 Month'})
                      </span>
                    </div>
                    <div style={{ fontSize: '13px', fontWeight: '600', color: '#2563EB' }}>
                      {billingCycle === 'Annual' 
                        ? (activePlan.discountPercent > 0 ? `${activePlan.discountPercent}% Discount Applied` : 'Standard 12-Month Rate') 
                        : 'Standard Monthly Rate'}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: '#475569' }}>
                    {billingCycle === 'Annual' ? (
                      <>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span>Base 12-Month Rate (₹{activePlan.monthlyAmount.toLocaleString()} × 12):</span>
                          <span style={{ fontWeight: '500' }}>₹{activePlan.fullAnnual.toLocaleString()}</span>
                        </div>
                        {activePlan.discountPercent > 0 ? (
                          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#16A34A', fontWeight: '600' }}>
                            <span>Annual Special Discount ({activePlan.discountPercent}% OFF):</span>
                            <span>-₹{activePlan.savings.toLocaleString()}</span>
                          </div>
                        ) : (
                          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748B', fontSize: '12px' }}>
                            <span>Annual Discount:</span>
                            <span>No discount configured (Full amount payable)</span>
                          </div>
                        )}
                      </>
                    ) : (
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Base 1-Month Plan Rate:</span>
                        <span style={{ fontWeight: '500' }}>₹{activePlan.monthlyAmount.toLocaleString()}</span>
                      </div>
                    )}

                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      fontSize: '16px', 
                      fontWeight: '800', 
                      color: '#0F172A', 
                      borderTop: '1px dashed #E2E8F0', 
                      paddingTop: '10px', 
                      marginTop: '4px' 
                    }}>
                      <span>Total Amount Payable:</span>
                      <span style={{ color: '#2563EB' }}>₹{grandTotal.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ 
                  background: '#F8FAFC', 
                  border: '1px dashed #CBD5E1', 
                  borderRadius: '14px', 
                  padding: '24px 20px', 
                  marginBottom: '28px',
                  textAlign: 'center',
                  color: '#64748B',
                  fontSize: '14px'
                }}>
                  Please select one of the subscription tiers above to view the billing summary and payment options.
                </div>
              )}

              {/* Payment Methods */}
              {activePlan && (
                <div style={{ borderTop: '1px solid var(--border-color, #E2E8F0)', paddingTop: '24px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '16px' }}>Select Payment Method</h4>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', marginBottom: '24px' }}>
                  {/* Option A: UPI QR */}
                  <div
                    onClick={() => setPaymentMethod('upi_qr')}
                    style={{
                      border: paymentMethod === 'upi_qr' ? '2px solid #2563EB' : '1px solid var(--border-color, #E2E8F0)',
                      background: paymentMethod === 'upi_qr' ? 'rgba(37,99,235,0.03)' : 'var(--card-bg, white)',
                      padding: '16px',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px'
                    }}
                  >
                    <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#EFF6FF', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <QrCode size={20} />
                    </div>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '14px', color: 'var(--text-title)' }}>Scan UPI QR</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>GPay, PhonePe, Paytm</div>
                    </div>
                  </div>

                  {/* Option B: Razorpay */}
                  <div
                    onClick={() => setPaymentMethod('razorpay')}
                    style={{
                      border: paymentMethod === 'razorpay' ? '2px solid #2563EB' : '1px solid var(--border-color, #E2E8F0)',
                      background: paymentMethod === 'razorpay' ? 'rgba(37,99,235,0.03)' : 'var(--card-bg, white)',
                      padding: '16px',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px'
                    }}
                  >
                    <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#F0FDF4', color: '#16A34A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <CreditCard size={20} />
                    </div>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '14px', color: 'var(--text-title)' }}>Razorpay Checkout</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Cards, Netbanking, Wallet</div>
                    </div>
                  </div>
                </div>

                {/* UPI QR Display Panel */}
                {paymentMethod === 'upi_qr' && (
                  <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', textAlign: 'center', marginBottom: '24px' }}>
                    <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '4px' }}>
                      Scan QR to Pay Total: <span style={{ color: '#2563EB', fontSize: '18px' }}>₹{grandTotal.toLocaleString()}</span>
                    </div>
                    <p style={{ fontSize: '12px', color: '#64748B', marginBottom: '16px' }}>Scan with any UPI app on your phone (Google Pay, PhonePe, Paytm, BHIM, Cred)</p>

                    {/* Dynamic Real Scannable UPI QR Code */}
                    <div style={{ display: 'inline-block', background: 'white', padding: '16px', borderRadius: '16px', border: '1px solid #CBD5E1', boxShadow: '0 4px 14px rgba(0,0,0,0.06)', marginBottom: '14px' }}>
                      <QRCodeSVG 
                        value={`upi://pay?pa=${adminUpiId}&pn=BizTech%20Platform&am=${grandTotal}&cu=INR&tn=BizTech%20${encodeURIComponent(activePlan.title)}`}
                        size={180}
                        level="H"
                        includeMargin={false}
                      />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '16px' }}>
                      <span style={{ fontSize: '13px', color: '#64748B' }}>Official Platform UPI ID:</span>
                      <span style={{ fontSize: '14px', fontWeight: '700', color: '#0F172A', fontFamily: 'monospace' }}>{adminUpiId}</span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(adminUpiId);
                          setUpiCopied(true);
                          setTimeout(() => setUpiCopied(false), 2000);
                        }}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: upiCopied ? '#10B981' : '#2563EB', display: 'flex', alignItems: 'center' }}
                        title="Copy UPI ID"
                      >
                        {upiCopied ? <Check size={16} /> : <Copy size={16} />}
                      </button>
                    </div>

                    {/* UTR / Reference ID & Proof Upload Entry */}
                    <div style={{ maxWidth: '480px', margin: '0 auto', background: 'white', border: '1px solid #CBD5E1', borderRadius: '16px', padding: '20px', textAlign: 'left', boxShadow: '0 4px 14px rgba(0,0,0,0.04)' }}>
                      
                      {/* Field 1: UTR Number */}
                      <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#1E293B', marginBottom: '6px' }}>
                          Enter 12-digit UPI Reference / UTR Number <span style={{ color: '#EF4444' }}>*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. 432109876543"
                          maxLength={22}
                          value={utrNumber}
                          onChange={(e) => setUtrNumber(e.target.value.replace(/[^0-9A-Za-z]/g, ''))}
                          style={{ width: '100%', padding: '11px 14px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px', outline: 'none', boxSizing: 'border-box', fontFamily: 'monospace', fontWeight: '700', letterSpacing: '1px' }}
                        />
                        <span style={{ fontSize: '11px', color: '#64748B', marginTop: '4px', display: 'block' }}>
                          Found in your UPI payment details (Google Pay, PhonePe, Paytm, BHIM, etc.).
                        </span>
                      </div>

                      {/* Field 2: Upload Payment Proof */}
                      <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#1E293B', marginBottom: '6px' }}>
                          Upload Payment Screenshot / Receipt <span style={{ color: '#EF4444' }}>*</span>
                        </label>

                        {!proofFile ? (
                          <label style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            padding: '18px',
                            borderRadius: '10px',
                            border: '2px dashed #94A3B8',
                            background: '#F8FAFC',
                            cursor: 'pointer',
                            textAlign: 'center',
                            transition: 'border-color 0.2s'
                          }}>
                            <Upload size={24} color="#2563EB" />
                            <span style={{ fontSize: '13px', fontWeight: '600', color: '#1E293B' }}>
                              Click to browse or drop payment receipt
                            </span>
                            <span style={{ fontSize: '11px', color: '#64748B' }}>
                              JPG, PNG, WEBP or PDF receipt (Max 15MB)
                            </span>
                            <input
                              type="file"
                              accept=".jpg,.jpeg,.png,.webp,.pdf,image/*"
                              onChange={handleProofFileChange}
                              style={{ display: 'none' }}
                            />
                          </label>
                        ) : (
                          <div style={{ border: '1px solid #CBD5E1', borderRadius: '10px', padding: '12px', background: '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                              {proofPreview ? (
                                <img src={proofPreview} alt="Receipt preview" style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #CBD5E1' }} />
                              ) : (
                                <div style={{ width: '48px', height: '48px', borderRadius: '6px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB' }}>
                                  <FileText size={24} />
                                </div>
                              )}
                              <div style={{ minWidth: 0 }}>
                                <div style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                  {proofFile.name}
                                </div>
                                <div style={{ fontSize: '11px', color: '#16A34A', fontWeight: '600' }}>
                                  {(proofFile.size / 1024).toFixed(1)} KB • Ready to submit
                                </div>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => { setProofFile(null); setProofPreview(null); }}
                              style={{ background: '#FEE2E2', border: 'none', color: '#EF4444', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}
                            >
                              <X size={14} /> Remove
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Submit Button */}
                      <button
                        type="button"
                        onClick={handleUpiSubmit}
                        disabled={loading || uploadingProof}
                        style={{
                          width: '100%',
                          background: '#10B981',
                          color: 'white',
                          border: 'none',
                          padding: '13px 20px',
                          borderRadius: '10px',
                          fontSize: '14px',
                          fontWeight: '700',
                          cursor: (loading || uploadingProof) ? 'not-allowed' : 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                          boxShadow: '0 4px 12px rgba(16,185,129,0.25)'
                        }}
                      >
                        {loading || uploadingProof ? (
                          <>
                            <Loader2 size={18} className="animate-spin" /> Submitting for Admin Approval...
                          </>
                        ) : (
                          <>
                            <Send size={18} /> Submit for Admin Approval
                          </>
                        )}
                      </button>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center', marginTop: '10px', color: '#64748B', fontSize: '11px' }}>
                        <ShieldCheck size={14} color="#10B981" />
                        <span>Payment verified by platform admin before account access is activated.</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Razorpay Trigger Button */}
                {paymentMethod === 'razorpay' && (
                  <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', textAlign: 'center', marginBottom: '24px' }}>
                    <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '8px' }}>
                      Total Payable: ₹{grandTotal.toLocaleString()}
                    </div>
                    <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '18px' }}>
                      Official Razorpay Gateway supporting Credit/Debit Cards, NetBanking, UPI, and Mobile Wallets.
                    </p>
                    <button
                      onClick={handleRazorpayCheckout}
                      disabled={loading}
                      style={{
                        background: '#0F172A',
                        color: 'white',
                        border: 'none',
                        padding: '13px 28px',
                        borderRadius: '10px',
                        fontSize: '14px',
                        fontWeight: '700',
                        cursor: loading ? 'not-allowed' : 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        boxShadow: '0 4px 12px rgba(15,23,42,0.15)'
                      }}
                    >
                      {loading ? <Loader2 size={18} className="animate-spin" /> : <CreditCard size={18} />}
                      Pay ₹{grandTotal.toLocaleString()} with Razorpay
                    </button>
                  </div>
                )}
              </div>
              )}
            </div>
          )}

          {/* Navigation Bottom Actions */}
          {currentStep < (isAlreadyPaid ? 4 : 5) ? (
            <div style={{ display: 'flex', justifyContent: currentStep > 0 ? 'space-between' : 'flex-end', alignItems: 'center', marginTop: '24px' }}>
              {currentStep > 0 && (
                <button
                  type="button"
                  onClick={handleBack}
                  style={{
                    background: 'white',
                    color: 'var(--text-title, #0F172A)',
                    border: '1px solid var(--border-color, #E2E8F0)',
                    padding: '12px 24px',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <ArrowLeft size={16} /> Back
                </button>
              )}
              <button
                onClick={handleNext}
                style={{
                  background: '#2563EB',
                  color: 'white',
                  border: 'none',
                  padding: '12px 28px',
                  borderRadius: '12px',
                  fontSize: '14px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 12px rgba(37,99,235,0.25)'
                }}
              >
                Continue to Next Step <ArrowRight size={16} />
              </button>
            </div>
          ) : isAlreadyPaid && currentStep === 4 ? (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px' }}>
              <button
                type="button"
                onClick={handleBack}
                style={{
                  background: 'white',
                  color: 'var(--text-title, #0F172A)',
                  border: '1px solid var(--border-color, #E2E8F0)',
                  padding: '12px 24px',
                  borderRadius: '12px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <ArrowLeft size={16} /> Back
              </button>
              <button
                onClick={() => handleCompleteOnboarding()}
                disabled={loading}
                style={{
                  background: '#16A34A',
                  color: 'white',
                  border: 'none',
                  padding: '12px 28px',
                  borderRadius: '12px',
                  fontSize: '14px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 12px rgba(22,163,74,0.25)'
                }}
              >
                {loading ? (
                  <>
                    <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Saving Setup...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={16} /> Save & Complete Setup
                  </>
                )}
              </button>
            </div>
          ) : !isAlreadyPaid && currentStep === 5 ? (
            <div style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', marginTop: '24px' }}>
              <button
                type="button"
                onClick={handleBack}
                style={{
                  background: 'white',
                  color: 'var(--text-title, #0F172A)',
                  border: '1px solid var(--border-color, #E2E8F0)',
                  padding: '12px 24px',
                  borderRadius: '12px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <ArrowLeft size={16} /> Back to Documents
              </button>
            </div>
          ) : null}
          </>
          ) : (
            /* ========================================================================= */
            /* PENDING ADMIN APPROVAL CONFIRMATION VIEW                                 */
            /* ========================================================================= */
            <div style={{ background: 'var(--card-bg, #FFFFFF)', borderRadius: '24px', border: '1px solid var(--border-color, #E2E8F0)', padding: '44px 32px', textAlign: 'center', boxShadow: '0 8px 30px rgba(0,0,0,0.05)', maxWidth: '640px', margin: '20px auto' }}>
              <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: '#FEF3C7', color: '#D97706', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto', boxShadow: '0 0 0 8px #FFFBEB' }}>
                <Clock size={36} />
              </div>
              
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#FEF3C7', color: '#B45309', padding: '5px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '700', marginBottom: '14px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#F59E0B', display: 'inline-block' }}></span>
                Verification Pending Admin Approval
              </div>

              <h2 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--text-title, #0F172A)', margin: '0 0 10px 0' }}>
                Payment Proof Submitted!
              </h2>

              <p style={{ fontSize: '14px', color: 'var(--text-secondary, #64748B)', lineHeight: '1.6', marginBottom: '26px', maxWidth: '520px', margin: '0 auto 26px auto' }}>
                Thank you for completing registration for <strong>{submittedApprovalData.businessName}</strong>. Your UPI QR payment screenshot and UTR number have been sent to the platform administrator for verification.
              </p>

              {/* Details Summary Card */}
              <div style={{ background: 'var(--bg-color, #F8FAFC)', border: '1px solid var(--border-color, #E2E8F0)', borderRadius: '16px', padding: '22px', textAlign: 'left', marginBottom: '24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', fontSize: '13px' }}>
                  <div>
                    <span style={{ color: '#64748B', display: 'block', fontSize: '11px', textTransform: 'uppercase', fontWeight: '700' }}>Registered Business</span>
                    <strong style={{ color: 'var(--text-title, #0F172A)', fontSize: '14px' }}>{submittedApprovalData.businessName}</strong>
                  </div>
                  <div>
                    <span style={{ color: '#64748B', display: 'block', fontSize: '11px', textTransform: 'uppercase', fontWeight: '700' }}>Business Owner</span>
                    <strong style={{ color: 'var(--text-title, #0F172A)', fontSize: '14px' }}>{submittedApprovalData.ownerName}</strong>
                  </div>
                  <div>
                    <span style={{ color: '#64748B', display: 'block', fontSize: '11px', textTransform: 'uppercase', fontWeight: '700' }}>Selected Plan</span>
                    <strong style={{ color: 'var(--text-title, #0F172A)' }}>{submittedApprovalData.planTitle} ({submittedApprovalData.billingCycle})</strong>
                  </div>
                  <div>
                    <span style={{ color: '#64748B', display: 'block', fontSize: '11px', textTransform: 'uppercase', fontWeight: '700' }}>Total Paid</span>
                    <strong style={{ color: '#2563EB', fontSize: '16px', fontWeight: '800' }}>₹{submittedApprovalData.grandTotal.toLocaleString()}</strong>
                  </div>
                  <div>
                    <span style={{ color: '#64748B', display: 'block', fontSize: '11px', textTransform: 'uppercase', fontWeight: '700' }}>UTR / Reference Number</span>
                    <span style={{ fontFamily: 'monospace', fontWeight: '700', color: '#0F172A', background: '#E2E8F0', padding: '3px 8px', borderRadius: '6px', fontSize: '13px', display: 'inline-block', marginTop: '2px' }}>
                      {submittedApprovalData.utrNumber}
                    </span>
                  </div>
                  <div>
                    <span style={{ color: '#64748B', display: 'block', fontSize: '11px', textTransform: 'uppercase', fontWeight: '700' }}>Receipt File</span>
                    <span style={{ color: '#16A34A', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                      <CheckCircle2 size={14} /> {submittedApprovalData.fileName}
                    </span>
                  </div>
                </div>

                {submittedApprovalData.proofUrl && (
                  <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '12px', color: '#64748B', fontWeight: '600' }}>Uploaded Receipt Preview:</span>
                    <a 
                      href={`${import.meta.env.VITE_API_URL}${submittedApprovalData.proofUrl}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{ fontSize: '12px', color: '#2563EB', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '4px', textDecoration: 'none' }}
                    >
                      <Eye size={14} /> View Uploaded Proof Document
                    </a>
                  </div>
                )}
              </div>

              {/* Informative Guidance Banner */}
              <div style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: '12px', padding: '16px', fontSize: '13px', color: '#1E40AF', marginBottom: '28px', textAlign: 'left', lineHeight: '1.5' }}>
                <strong>What happens next?</strong> Once the platform administrator verifies your payment receipt and UTR number, your account status will transition to <em>Active</em>. You can then return to the login page and sign in with your email and password to begin setting up your products, branches, and staff.
              </div>

              {/* Bottom Actions */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={handleBackToCustomer}
                  style={{
                    background: '#2563EB',
                    color: 'white',
                    border: 'none',
                    padding: '13px 32px',
                    borderRadius: '10px',
                    fontWeight: '700',
                    fontSize: '14px',
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(37,99,235,0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <ArrowLeft size={16} /> Return to Customer Profile
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/admin/customers')}
                  style={{
                    background: 'var(--bg-color, #F1F5F9)',
                    color: 'var(--text-title, #334155)',
                    border: '1px solid var(--border-color, #CBD5E1)',
                    padding: '13px 24px',
                    borderRadius: '10px',
                    fontWeight: '600',
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}
                >
                  Customer Directory
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>

      {/* ========================================================================= */}
      {/* RAZORPAY PAYMENT MODAL                                                    */}
      {/* ========================================================================= */}
      {showRazorpayModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(6px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '20px'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '20px',
            maxWidth: '460px',
            width: '100%',
            overflow: 'hidden',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
            border: '1px solid #E2E8F0'
          }}>
            {/* Modal Header */}
            <div style={{ background: '#0F172A', color: 'white', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '12px', color: '#38BDF8', fontWeight: '700' }}>RAZORPAY SECURE GATEWAY</div>
                <div style={{ fontSize: '18px', fontWeight: '800' }}>Pay ₹{grandTotal.toLocaleString()}</div>
              </div>
              <button onClick={() => setShowRazorpayModal(false)} style={{ background: 'transparent', border: 'none', color: '#94A3B8', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'flex', gap: '8px', background: '#F1F5F9', padding: '4px', borderRadius: '10px', marginBottom: '20px' }}>
                <button
                  onClick={() => setRazorpayTab('card')}
                  style={{
                    flex: 1,
                    border: 'none',
                    background: razorpayTab === 'card' ? 'white' : 'transparent',
                    color: razorpayTab === 'card' ? '#0F172A' : '#64748B',
                    padding: '8px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Card
                </button>
                <button
                  onClick={() => setRazorpayTab('netbanking')}
                  style={{
                    flex: 1,
                    border: 'none',
                    background: razorpayTab === 'netbanking' ? 'white' : 'transparent',
                    color: razorpayTab === 'netbanking' ? '#0F172A' : '#64748B',
                    padding: '8px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Netbanking
                </button>
                <button
                  onClick={() => setRazorpayTab('upi')}
                  style={{
                    flex: 1,
                    border: 'none',
                    background: razorpayTab === 'upi' ? 'white' : 'transparent',
                    color: razorpayTab === 'upi' ? '#0F172A' : '#64748B',
                    padding: '8px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  UPI ID
                </button>
              </div>

              {razorpayTab === 'card' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: '600', color: '#475569', display: 'block', marginBottom: '4px' }}>Card Number</label>
                    <input type="text" placeholder="4242 •••• •••• 4242" defaultValue="4111 2222 3333 4444" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div>
                      <label style={{ fontSize: '12px', fontWeight: '600', color: '#475569', display: 'block', marginBottom: '4px' }}>Expiry</label>
                      <input type="text" placeholder="MM/YY" defaultValue="12/28" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', fontWeight: '600', color: '#475569', display: 'block', marginBottom: '4px' }}>CVV</label>
                      <input type="text" placeholder="123" defaultValue="888" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }} />
                    </div>
                  </div>
                </div>
              )}

              {razorpayTab === 'netbanking' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
                  {['HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank'].map(bank => (
                    <div key={bank} style={{ padding: '12px', border: '1px solid #CBD5E1', borderRadius: '8px', textAlign: 'center', fontSize: '13px', fontWeight: '600', cursor: 'pointer', background: '#F8FAFC' }}>
                      {bank}
                    </div>
                  ))}
                </div>
              )}

              {razorpayTab === 'upi' && (
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#475569', display: 'block', marginBottom: '4px' }}>Enter VPA / UPI ID</label>
                  <input type="text" placeholder="username@okhdfcbank" defaultValue="user@upi" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }} />
                </div>
              )}

              <button
                onClick={() => {
                  setShowRazorpayModal(false);
                  handleCompleteOnboarding('Razorpay');
                }}
                disabled={loading}
                style={{
                  width: '100%',
                  background: '#2563EB',
                  color: 'white',
                  border: 'none',
                  padding: '14px',
                  borderRadius: '10px',
                  fontSize: '15px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                {loading ? <Loader2 size={18} className="animate-spin" /> : <ShieldCheck size={18} />}
                Confirm Payment & Launch Workspace
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Onboarding;