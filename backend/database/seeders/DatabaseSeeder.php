<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\InquriyCategory;
use App\Models\Brand;
use App\Models\Company;
use App\Models\Inquiry;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create Users
        $users = [
            [
                'name' => 'Ahmad Rezaei',
                'email' => 'ahmad.rezaei@company.com',
                'password' => Hash::make('password123'),
                'roles' => 'general_manager',
                'profile' => 'Experienced general manager with 10+ years in business operations',
                'phone' => '09121234567',
                'start_date' => now()->subYears(2),
                'working_hour' => now()->setTime(8, 0),
                'unit_id' => null,
                'gender' => 'male',
                'job' => 'General Manager',
                'birthday' => now()->subYears(35),
            ],
            [
                'name' => 'Sara Mohammadi',
                'email' => 'sara.mohammadi@company.com',
                'password' => Hash::make('password123'),
                'roles' => 'business_manager',
                'profile' => 'Business development specialist with strong market analysis skills',
                'phone' => '09129876543',
                'start_date' => now()->subYear(),
                'working_hour' => now()->setTime(9, 0),
                'unit_id' => null,
                'gender' => 'female',
                'job' => 'Business Manager',
                'birthday' => now()->subYears(30),
            ],
            [
                'name' => 'Hassan Karimi',
                'email' => 'hassan.karimi@company.com',
                'password' => Hash::make('password123'),
                'roles' => 'inquiry_expert',
                'profile' => 'Expert in handling customer inquiries and business communications',
                'phone' => '09135554321',
                'start_date' => now()->subMonths(8),
                'working_hour' => now()->setTime(8, 30),
                'unit_id' => null,
                'gender' => 'male',
                'job' => 'Inquiry Specialist',
                'birthday' => now()->subYears(28),
            ]
        ];

        foreach ($users as $userData) {
            User::create($userData);
        }

        // Create Inquiry Categories
        $inquiryCategories = [
            [
                'name' => 'Product Information',
                'description' => 'General product information and specifications',
                'status' => 'active',
            ],
            [
                'name' => 'Pricing',
                'description' => 'Price quotes and cost-related inquiries',
                'status' => 'active',
            ],
            [
                'name' => 'Technical Support',
                'description' => 'Technical assistance and troubleshooting',
                'status' => 'active',
            ],
            [
                'name' => 'Partnership',
                'description' => 'Business partnership and collaboration inquiries',
                'status' => 'active',
            ],
            [
                'name' => 'Custom Orders',
                'description' => 'Customization and special order requests',
                'status' => 'active',
            ]
        ];

        foreach ($inquiryCategories as $categoryData) {
            InquriyCategory::create($categoryData);
        }

        // Create Brands
        $brands = [
            [
                'name' => 'TechPro',
                'description' => 'Premium technology solutions and equipment',
                'status' => 'active',
            ],
            [
                'name' => 'InnovateCorp',
                'description' => 'Innovative products for modern businesses',
                'status' => 'active',
            ],
            [
                'name' => 'QualityFirst',
                'description' => 'High-quality products with excellent reliability',
                'status' => 'active',
            ],
            [
                'name' => 'EcoSolutions',
                'description' => 'Environmentally friendly and sustainable products',
                'status' => 'active',
            ],
            [
                'name' => 'ValueMax',
                'description' => 'Cost-effective solutions without compromising quality',
                'status' => 'deactive',
            ]
        ];

        foreach ($brands as $brandData) {
            Brand::create($brandData);
        }

        // Create Companies
        $companies = [
            [
                'name' => 'Pars Industrial Group',
                'register_code' => '1234567890',
                'economic_code' => '123456789012',
                'national_code' => '10987654321',
                'postal_code' => '1234567890',
                'phone' => '02112345678',
                'state' => 'Tehran',
                'city' => 'Tehran',
                'address' => 'No. 123, Valiasr Street, Tehran, Iran',
                'type' => 'customer',
                'image' => null,
                'description' => 'Leading industrial manufacturing company in Iran',
            ],
            [
                'name' => 'Khorasan Trade Company',
                'register_code' => '2345678901',
                'economic_code' => '234567890123',
                'national_code' => '21098765432',
                'postal_code' => '2345678901',
                'phone' => '05132345678',
                'state' => 'Khorasan Razavi',
                'city' => 'Mashhad',
                'address' => 'No. 456, Imam Reza Boulevard, Mashhad, Iran',
                'type' => 'supplier',
                'image' => null,
                'description' => 'Major supplier of raw materials and components',
            ],
            [
                'name' => 'Isfahan Steel Corporation',
                'register_code' => '3456789012',
                'economic_code' => '345678901234',
                'national_code' => '32109876543',
                'postal_code' => '3456789012',
                'phone' => '03112345678',
                'state' => 'Isfahan',
                'city' => 'Isfahan',
                'address' => 'Industrial Zone, Isfahan, Iran',
                'type' => 'customer',
                'image' => null,
                'description' => 'Steel production and processing facility',
            ],
            [
                'name' => 'Shiraz Tech Solutions',
                'register_code' => '4567890123',
                'economic_code' => '456789012345',
                'national_code' => '43210987654',
                'postal_code' => '4567890123',
                'phone' => '07112345678',
                'state' => 'Fars',
                'city' => 'Shiraz',
                'address' => 'Technology Park, Shiraz, Iran',
                'type' => 'customer',
                'image' => null,
                'description' => 'IT solutions and software development company',
            ]
        ];

        foreach ($companies as $companyData) {
            Company::create($companyData);
        }

        // Create Inquiries
        $inquiries = [
            [
                'number' => 'INQ-2024-001',
                'company_id' => 1, // Pars Industrial Group
                'category_id' => 1, // Product Information
                'description' => 'Request for detailed specifications of industrial equipment model XYZ-500',
                'expire_date_time' => now()->addDays(30)->format('Y-m-d H:i:s'),
                'status' => 'under_review',
                'create_date' => now()->format('Y-m-d'),
            ],
            [
                'number' => 'INQ-2024-002',
                'company_id' => 2, // Khorasan Trade Company
                'category_id' => 2, // Pricing
                'description' => 'Price quotation for bulk order of 1000 units of product ABC-200',
                'expire_date_time' => now()->addDays(15)->format('Y-m-d H:i:s'),
                'status' => 'confirmed',
                'create_date' => now()->subDays(5)->format('Y-m-d'),
            ],
            [
                'number' => 'INQ-2024-003',
                'company_id' => 3, // Isfahan Steel Corporation
                'category_id' => 3, // Technical Support
                'description' => 'Technical assistance needed for installation and configuration of new machinery',
                'expire_date_time' => now()->addDays(7)->format('Y-m-d H:i:s'),
                'status' => 'under_review',
                'create_date' => now()->subDays(2)->format('Y-m-d'),
            ],
            [
                'number' => 'INQ-2024-004',
                'company_id' => 4, // Shiraz Tech Solutions
                'category_id' => 4, // Partnership
                'description' => 'Exploring partnership opportunities for joint software development projects',
                'expire_date_time' => now()->addDays(45)->format('Y-m-d H:i:s'),
                'status' => 'under_review',
                'create_date' => now()->subDays(1)->format('Y-m-d'),
            ],
            [
                'number' => 'INQ-2024-005',
                'company_id' => 1, // Pars Industrial Group
                'category_id' => 5, // Custom Orders
                'description' => 'Custom modification request for existing product line to meet specific requirements',
                'expire_date_time' => now()->addDays(60)->format('Y-m-d H:i:s'),
                'status' => 'purchased',
                'create_date' => now()->subDays(10)->format('Y-m-d'),
            ]
        ];

        foreach ($inquiries as $inquiryData) {
            Inquiry::create($inquiryData);
        }

        $this->command->info('Database seeded successfully!');
        $this->command->info('Created:');
        $this->command->info('- ' . count($users) . ' users');
        $this->command->info('- ' . count($inquiryCategories) . ' inquiry categories');
        $this->command->info('- ' . count($brands) . ' brands');
        $this->command->info('- ' . count($companies) . ' companies');
        $this->command->info('- ' . count($inquiries) . ' inquiries');
    }
}

