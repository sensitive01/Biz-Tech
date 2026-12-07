// Group 1: Businesses that Sell Only Products Categories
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

// Group 2: Businesses that Provide Only Services Categories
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

// Group 3: Businesses that Sell Products & Provide Services Categories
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

// Group 4: Institutions & Organisations Categories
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

const CATEGORY_SUBCATEGORIES_MAP = {
  // 1. Group 1: Businesses that Sell Only Products Categories
  'general retail and grocery': [
    'Grocery & Kirana Stores', 'Supermarkets', 'Hypermarkets', 'Mini Marts',
    'Departmental Stores', 'Convenience Stores', 'General Stores', 'Variety Stores',
    'Multi-Brand Retail Stores', 'Franchise Retail Stores', 'Online Product Retail Stores',
    'Wholesale & Bulk Trading Stores'
  ],
  'food and beverage products': [
    'Packaged Food Stores', 'Fruits & Vegetables Stores', 'Meat & Fish Stores',
    'Dairy Products Stores', 'Bakery Product Stores', 'Sweets & Snacks Stores',
    'Frozen Food Stores', 'Organic Food Stores', 'Beverage & Soft Drink Stores', 'Bottled Water Stores'
  ],
  'clothing fashion and accessories': [
    'Clothing & Garment Stores', "Men's & Women's Wear Stores", 'Kids & Baby Wear Stores',
    'Textile & Fabric Stores', 'Saree & Ethnic Wear Stores', 'Footwear Stores',
    'Bags & Luggage Stores', 'Fashion Accessories Stores', 'Tailoring Material Stores',
    'Eyewear & Sunglasses Stores'
  ],
  'electronics and electrical products': [
    'Mobile Phone Stores', 'Computer & Laptop Stores', 'Consumer Electronics Stores',
    'Electrical Goods Stores', 'Home Appliance Stores', 'Television & Audio Equipment Stores',
    'Lighting & LED Stores', 'CCTV & Security Equipment Stores', 'Electronic Components Stores', 'Solar Equipment Stores'
  ],
  'jewellery watches and luxury goods': [
    'Gold & Diamond Jewellery Stores', 'Silver & Gemstone Stores', 'Imitation & Fashion Jewellery Stores',
    'Watch & Timepiece Stores', 'Luxury Gift & Collectibles Stores',
    'Designer Accessories & Leather Goods', 'Perfumes & Luxury Fragrances'
  ],
  'home furniture and household products': [
    'Furniture Stores', 'Home Decor Stores', 'Kitchenware & Utensils Stores', 'Household Goods Stores',
    'Mattress & Bedding Stores', 'Plastic & Cleaning Product Stores', 'Gift & Novelty Stores',
    'Toys & Games Stores', 'Sports Goods Stores', 'Stationery & Book Stores',
    'Musical Instrument Stores', 'Pet Product Stores'
  ],
  'hardware building materials and industrial supplies': [
    'Hardware & Fastener Stores', 'Building Material Suppliers', 'Cement & Steel Suppliers',
    'Plumbing & Sanitaryware Stores', 'Paint & Coating Material Suppliers',
    'Construction Electrical Material Suppliers', 'Tiles & Flooring Stores',
    'Industrial Machinery & Tools Suppliers', 'Safety Equipment Suppliers',
    'Packaging Material Suppliers', 'Industrial Raw Material Suppliers', 'Agricultural Equipment Suppliers'
  ],
  'automobile and automotive products': [
    'Two-Wheeler Dealers', 'Four-Wheeler Dealers', 'Commercial & Electric Vehicle Dealers',
    'Used Vehicle Dealers', 'Automobile Spare Parts Stores', 'Tyre & Battery Stores',
    'Automobile Accessories Stores', 'Auto Electrical Parts Stores', 'Automobile Lubricants & Oil Stores'
  ],
  'medical personal care and wellness products': [
    'Pharmacy & Medical Stores', 'Surgical & Medical Equipment Stores',
    'Cosmetics & Beauty Product Stores', 'Skincare & Haircare Stores',
    'Ayurvedic & Herbal Product Stores', 'Health Supplements & Nutrition Stores',
    'Baby Care & Hygiene Product Stores', 'Optical & Hearing Aid Product Stores'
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

  // 2. Group 2: Businesses that Provide Only Services Categories
  'transportation and logistics services': [
    'Freight & Cargo Transport', 'Logistics & Supply Chain Services', 'Courier & Parcel Delivery',
    'Packers & Movers', 'Fleet Management & Transport Contractors', 'Cab & Taxi Services',
    'Auto & Two-Wheeler Transport', 'Vehicle Towing & Roadside Assistance',
    'Cold Chain & Warehouse Logistics', 'Driving Schools'
  ],
  'travel and accommodation services': [
    'Travel & Tour Operators', 'Travel Agencies & Ticketing', 'Hotels & Resorts',
    'Homestays', 'Hostels & PGs', 'Vacation Rentals & Serviced Apartments',
    'Vehicle & Self-Drive Rentals', 'Event & Hospitality Services',
    'Pilgrimage & Holiday Packages', 'Visa & Passport Assistance'
  ],
  'professional and business services': [
    'Business & Management Consultancy', 'Legal Consultancy & Law Firms', 'Accounting & Bookkeeping',
    'Auditing & Tax Advisory', 'Company Registration & Compliance', 'HR & Recruitment Agencies',
    'Marketing & Advertising Agencies', 'Public Relations & Branding',
    'Event Management & Wedding Planners', 'Market Research & BPO Services'
  ],
  'it and digital services': [
    'Software & App Development', 'Website Design & Development', 'Digital Marketing & SEO Services',
    'Social Media Management', 'Cloud Computing & DevOps', 'Cybersecurity Services',
    'IT Support & Networking', 'UI/UX Design & Graphic Design',
    'Video Editing & Media Production', 'Software Testing & QA Services'
  ],
  'financial and insurance services': [
    'Financial Planning & Wealth Advisory', 'Insurance Agencies & Brokers', 'Loan & Mortgage Consultancy',
    'Mutual Fund & Investment Advisory', 'Chartered Accountant & GST Services', 'Payroll & Billing Services',
    'Credit & Debt Advisory', 'Microfinance & Payment Services', 'Stock & Commodity Broking Services'
  ],
  'property facility and security services': [
    'Real Estate & Property Consultancy', 'Property Management Services', 'Security Guard & Surveillance Services',
    'Housekeeping & Facility Management', 'Architecture & Interior Design', 'Civil & Building Contracting',
    'Property Valuation & Surveying', 'Pest Control Services', 'Landscaping & Gardening Services'
  ],
  'repair maintenance and technical services': [
    'Automobile Service & Repair Garages', 'Appliance & AC Repair Services', 'Computer & Mobile Repair Services',
    'Electrical & Plumbing Maintenance', 'Carpentry & Painting Services', 'Machinery & Industrial Maintenance',
    'CCTV & Solar System Maintenance', 'Welding & Fabrication Services', 'Lift & Elevator Maintenance'
  ],
  'personal care wellness and lifestyle services': [
    'Beauty Parlours & Hair Salons', 'Spa & Massage Centres', 'Fitness Gyms & Yoga Studios',
    'Personal Training & Nutrition Coaching', 'Bridal Makeup & Styling Services', 'Laundry & Dry Cleaning Services',
    'Photography & Videography Studios', 'Pet Grooming & Care Services', 'Tailoring & Alteration Services'
  ],
  'environmental rental and other services': [
    'Waste Management & Recycling Services', 'Water Treatment & Sanitation Services', 'Solar & Renewable Energy Services',
    'Equipment & Machinery Rental', 'Event Tent & Audio-Visual Rental', 'Furniture & Appliance Rental',
    'Home & Office Cleaning Services', 'Custom & Miscellaneous Services'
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
  'creative design and media service': [
    'Graphic Design Agencies', 'Logo Design Services', 'Video Editing Services', 'Animation Studios',
    'Photography Studios', 'Videography Services', 'Audio Recording Studios', 'Content Writing Services',
    'Copywriting Services', 'Printing Design Services', 'Interior Design Services'
  ],
  'marketing advertising and promotion service': [
    'Digital Marketing Agencies', 'Advertising Agencies', 'Branding & Marketing Consultancy',
    'Social Media Management', 'SEO Services', 'Google Ads Management', 'Facebook & Instagram Ads Services',
    'Influencer Marketing Agencies', 'Lead Generation Agencies', 'Public Relations Agencies'
  ],
  'home and personal service': [
    'Electrician Services', 'Plumbing Services', 'Carpentry Services', 'Painting Services',
    'Home Cleaning Services', 'Pest Control Services', 'Appliance Repair Services', 'AC Repair & Maintenance',
    'Laundry Services', 'Dry Cleaning Services', 'Beauty Parlours', 'Salons & Spa Services', 'Makeup Artists', 'Home Maintenance Services'
  ],
  'construction architecture and property service': [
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
  'events and hospitality service': [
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

  // 3. Group 3: Businesses that Sell Products & Provide Services Categories
  'food and beverage businesses': [
    'Restaurants & Dining', 'Hotels & Resorts', 'Cafes & Coffee Shops', 'Bakeries with Food Service',
    'Sweet Shops with Catering', 'Fast Food Outlets', 'Juice & Beverage Shops',
    'Ice Cream Parlours', 'Food Trucks', 'Cloud Kitchens', 'Catering & Food Supply Businesses'
  ],
  'automobile and automotive businesses': [
    'Automobile Dealerships with Service Centres', 'Two-Wheeler Sales & Service Centres',
    'Four-Wheeler Sales & Service Centres', 'Electric Vehicle Sales & Service Centres',
    'Used Vehicle Sales & Service Businesses', 'Tyre Sales & Fitting Centres',
    'Battery Sales & Service Centres', 'Automobile Accessories & Installation Centres',
    'Car Detailing & Product Studios'
  ],
  'electronics electrical and it businesses': [
    'Mobile Sales & Repair Stores', 'Computer & Laptop Sales & Repair Stores',
    'Electronics Sales & Service Stores', 'Home Appliance Sales & Repair Centres',
    'CCTV Sales & Installation Businesses', 'Solar Equipment Sales & Installation Businesses',
    'Electrical Goods Sales & Contracting', 'IT Hardware Sales & Networking Support'
  ],
  'clothing textile and fashion businesses': [
    'Tailoring & Custom Stitching Boutiques', 'Saree & Ethnic Wear with Alteration',
    'Bridal & Designer Studios', 'Clothing Stores with Custom Printing',
    'Footwear Stores with Repair Services', 'Textile & Drapery with Curtain Installation',
    'Uniform Manufacturing & Supply'
  ],
  'jewellery watches and luxury goods businesses': [
    'Jewellery Stores with Repair & Polishing', 'Watch Stores with Repair & Servicing',
    'Gold & Silver Assaying with Retail', 'Custom Jewellery Design & Manufacturing',
    'Luxury Leather & Bag Repair with Sales', 'Optical & Eyewear with Eye Testing',
    'Perfume & Custom Gift Studios'
  ],
  'home furniture and household businesses': [
    'Furniture Sales with Assembly & Installation', 'Modular Kitchen Sales & Installation',
    'Home Decor & Interior Execution', 'Mattress & Upholstery with Custom Fitting',
    'Kitchenware & Appliance Servicing', 'Curtain, Blinds & Flooring Installation'
  ],
  'hardware building materials and construction businesses': [
    'Building Material Sales & Contracting', 'Cement & Steel Supply with Civil Works',
    'Tiles & Sanitaryware Sales with Fitting', 'Paint Sales with Painting Services',
    'Plumbing Material Sales with Plumbing Works', 'Doors, Windows & Glass Fabrication & Fitting',
    'Hardware Sales with Fabrication Works'
  ],
  'real estate and property businesses': [
    'Property Developers & Builders', 'Real Estate Agencies with Property Management',
    'Land & Plot Promoters', 'Commercial Space Leasing & Fit-Out',
    'Prefab & Modular Building Sales & Setup', 'Interior Turnkey & Furnished Property Solutions'
  ],
  'specialised equipment and machinery businesses': [
    'Industrial Machinery Sales & Maintenance', 'Agricultural Equipment Sales & Repair',
    'Medical & Lab Equipment Sales & Servicing', 'Construction Equipment Sales & Rental',
    'Office & Printing Equipment Sales & AMC', 'Commercial Kitchen Equipment Sales & Service',
    'Power Generator & Pump Sales & Service'
  ],

  // Legacy Group 3 Keys (retained for backward-compatible lookup of existing tenants)
  'food and hospitality business': [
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
  'electronics sales and service business': [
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
  'healthcare retail and service business': [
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
  'construction and building business': [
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
  'rental trading and business support': [
    'Machinery Sales & Rental', 'Equipment Sales & Rental', 'Furniture Sales & Rental',
    'Event Equipment Sales & Rental', 'Construction Equipment Sales & Rental',
    'Vehicle Sales & Rental', 'Office Equipment Sales & Maintenance', 'Packaging Supply & Customisation Businesses'
  ],

  // 4. Group 4: Institutions & Organisations Categories
  'education and training institutions': [
    'Play Schools & Pre-Schools', 'Primary & High Schools', 'Colleges & Universities',
    'Coaching & Competitive Exam Institutes', 'Professional Training Institutes',
    'Skill Development & Vocational Centres', 'Special Education Institutions',
    'Language & Music Academies'
  ],
  'healthcare and medical institutions': [
    'Multi-Speciality & General Hospitals', 'Specialty Hospitals', 'General & Dental Clinics',
    'Eye Hospitals & Clinics', 'Diagnostic Centres & Medical Laboratories',
    'Physiotherapy & Rehabilitation Centres', 'Nursing Homes',
    'Mental Health Institutions', 'Blood Banks & Medical Trusts'
  ],
  'government and public institutions': [
    'Government Departments & Offices', 'Municipal Corporations & Civic Bodies',
    'Public Sector Undertakings (PSUs)', 'Government Boards & Statutory Authorities',
    'Government Agencies & Public Service Institutions',
    'Local Government Bodies (Panchayat, Taluk, Zilla Parishad)', 'Public Libraries & Civic Centres'
  ],
  'religious and spiritual organisations': [
    'Temples', 'Churches', 'Mosques', 'Gurudwaras', 'Mutts & Ashrams',
    'Spiritual & Meditation Centres', 'Religious Trusts & Endowments',
    'Religious Educational Institutions', 'Pilgrimage Organisations'
  ],
  'ngos charitable and social welfare organisations': [
    'Non-Governmental Organisations (NGOs)', 'Charitable Trusts & Foundations',
    'Old Age Homes & Senior Care Trusts', 'Orphanages & Child Welfare Organisations',
    'Disability Support Organisations', 'Women Empowerment Organisations',
    'Community Development Organisations', 'Animal Welfare Organisations',
    'Environmental & Disaster Relief NGOs'
  ],
  'media broadcasting and digital content organisations': [
    'Television Channels & Broadcasters', 'Radio & Community Radio Stations',
    'News Agencies & Online News Platforms', 'Newspaper & Magazine Publishers',
    'Digital Media Houses', 'YouTube Channels & Creator Networks', 'Podcast & Audio Networks'
  ],
  'entertainment cultural and event organisations': [
    'Film & Television Production Houses', 'Music Labels & Recording Studios',
    'Animation & OTT Content Studios', 'Theatre & Performing Arts Organisations',
    'Cultural & Heritage Societies', 'Film Societies & Arts Foundations',
    'Public Event & Festival Committees'
  ],
  'clubs associations and membership organisations': [
    'Sports Clubs & Academies', 'Social & Recreational Clubs', 'Trade & Business Associations',
    'Chambers of Commerce', 'Professional Associations', "Residents' Welfare Associations (RWAs)",
    'Cultural & Alumni Associations', 'Cooperative Societies & Community Organisations'
  ],
  'research science and specialised institutions': [
    'Scientific & Technology Research Centres', 'Industrial & Policy Research Institutes',
    'Agricultural Research Institutions', 'Medical & Biotech Research Institutions',
    'Innovation & Start-up Incubation Centres', 'Environmental Research Organisations',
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
    'Dental Clinics', 'Eye Hospitals & Clinics', 'Diagnostic Centres & Labs', 'Pathology Laboratories',
    'Radiology & Imaging Centres', 'Ayurvedic Hospitals & Centres', 'Homeopathic Clinics', 'Physiotherapy & Rehabilitation Centres'
  ],
  'religious and spiritual institution': [
    'Temples', 'Churches', 'Mosques', 'Gurudwaras', 'Jain Temples', 'Buddhist Monasteries',
    'Spiritual Centres & Ashrams', 'Meditation & Yoga Centres', 'Religious Trusts & Boards'
  ],
  'ngos charitable trust and social organisation': [
    'Charitable Trusts', 'Non-Profit Organisations (NGOs)', 'Social Welfare Societies',
    'Child Welfare Organisations', 'Women Empowerment Organisations', 'Old Age Homes & Senior Care Trusts',
    'Animal Welfare Organisations', 'Environmental & Conservation NGOs', 'Disaster Relief Organisations'
  ],
  'media and broadcasting organisation': [
    'Television Channels', 'Radio Stations', 'Community Radio Stations', 'Newspaper Organisations',
    'Magazine Publishers', 'Digital Media Houses', 'YouTube Channels', 'Podcast Networks', 'Online News Platforms'
  ],
  'film entertainment and production house': [
    'Film Production Houses', 'Television Production Houses', 'Music Production Houses',
    'Animation Production Studios', 'Documentary Production Houses', 'OTT Content Production Houses',
    'Theatre Organisations', 'Entertainment Companies'
  ],
  'government and public sector organisation': [
    'Government Departments', 'Municipal Corporations', 'Government Offices',
    'Public Sector Undertakings (PSUs)', 'Autonomous Government Bodies', 'Government Development Authorities'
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

const isSubcategoryBelongingToCategory = (subName, catName) => {
  if (!subName || !catName) return false;
  const list = getSubCategoriesForCategory(catName);
  if (list.length === 0) return true; // fallback if unknown custom category
  const normSub = normalizeCategoryKey(subName);
  return list.some(item => normalizeCategoryKey(item) === normSub || item.toLowerCase().trim() === subName.toLowerCase().trim());
};

module.exports = {
  PRODUCT_CATEGORIES,
  SERVICE_CATEGORIES,
  BOTH_CATEGORIES,
  INSTITUTION_CATEGORIES,
  CATEGORY_SUBCATEGORIES_MAP,
  normalizeCategoryKey,
  getSubCategoriesForCategory,
  isSubcategoryBelongingToCategory
};
