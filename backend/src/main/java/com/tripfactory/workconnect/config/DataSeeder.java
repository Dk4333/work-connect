package com.tripfactory.workconnect.config;

import com.tripfactory.workconnect.entity.Property;
import com.tripfactory.workconnect.repository.PropertyRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;

@Configuration
public class DataSeeder {

        @Bean
        CommandLineRunner initDatabase(PropertyRepository propertyRepository) {
                return args -> {
                        // Update legacy properties if they exist
                        updateLegacyProperty(propertyRepository, "CoWork Villa Bali", "Munnar Tea Garden Resort",
                                        "Munnar, India",
                                        "Peaceful stay amidst tea gardens. Perfect for deep work.",
                                        new BigDecimal("2500.00"),
                                        "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80");

                        updateLegacyProperty(propertyRepository, "Tech Hub London", "Bangalore Startup Hub",
                                        "Bangalore, India",
                                        "High-tech workspace in the silicon valley of India.",
                                        new BigDecimal("3500.00"),
                                        "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80");

                        // Ensure they exist if not already (using new names)
                        createProperty(propertyRepository, "Munnar Tea Garden Resort", "Munnar, India",
                                        "Peaceful stay amidst tea gardens. Perfect for deep work.",
                                        new BigDecimal("2500.00"), 100, new BigDecimal("9.5"), true,
                                        "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80");

                        createProperty(propertyRepository, "Bangalore Startup Hub", "Bangalore, India",
                                        "High-tech workspace in the silicon valley of India.",
                                        new BigDecimal("3500.00"), 500, new BigDecimal("8.0"), true,
                                        "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80");

                        // Indian Properties
                        createProperty(propertyRepository, "Goa Beachside Workspace", "Goa, India",
                                        "Work with a sea view. High-speed wifi and relaxed vibes.",
                                        new BigDecimal("3000.00"), 150, new BigDecimal("9.0"), true,
                                        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80");

                        createProperty(propertyRepository, "Himalayan Workation", "Manali, India",
                                        "Serene mountain views, fresh air, and productive corners.",
                                        new BigDecimal("1800.00"), 100, new BigDecimal("9.2"), true,
                                        "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80");

                        createProperty(propertyRepository, "Royal Heritage Stay", "Jaipur, India",
                                        "Experience royalty while you work. Palace stay with modern amenities.",
                                        new BigDecimal("4000.00"), 200, new BigDecimal("8.5"), true,
                                        "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80");

                        createProperty(propertyRepository, "Backwater Serenity", "Alleppey, India",
                                        "Floating office on a houseboat. Unique and peaceful.",
                                        new BigDecimal("3200.00"), 50, new BigDecimal("8.8"), true,
                                        "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80");

                        createProperty(propertyRepository, "Ganges View Retreat", "Rishikesh, India",
                                        "Yoga and Work. Rejuvenate your mind while meeting deadlines.",
                                        new BigDecimal("2200.00"), 100, new BigDecimal("9.1"), true,
                                        "https://images.unsplash.com/photo-1565354972353-83c74cb76544?w=800&q=80");

                        createProperty(propertyRepository, "Coffee Estate Stay", "Coorg, India",
                                        "Surrounded by coffee plantations. Misty mornings and great coffee.",
                                        new BigDecimal("2800.00"), 80, new BigDecimal("9.3"), true,
                                        "https://images.unsplash.com/photo-1549421263-8959b8452588?w=800&q=80");

                        createProperty(propertyRepository, "Colonial French Hub", "Pondicherry, India",
                                        "French aesthetics, vibrant streets, and beach proximity.",
                                        new BigDecimal("2600.00"), 120, new BigDecimal("8.9"), true,
                                        "https://images.unsplash.com/photo-1582510003544-4b003b983504?w=800&q=80");

                        // Apply new logic to all properties
                        randomizeProperties(propertyRepository);
                };
        }

        private void createProperty(PropertyRepository repository, String name, String location, String description,
                        BigDecimal price, int wifi, BigDecimal score, boolean power, String image) {
                if (!repository.existsByName(name)) {
                        Property p = new Property();
                        p.setName(name);
                        p.setLocation(location);
                        p.setDescription(description);
                        p.setPricePerNight(price);
                        p.setWifiSpeedMbps(wifi);
                        p.setWorkScore(score);
                        p.setHasPowerBackup(power);
                        p.setImageUrl(image);
                        repository.save(p);
                }
        }

        private void updateLegacyProperty(PropertyRepository repository, String oldName, String newName,
                        String newLocation,
                        String newDescription, BigDecimal newPrice, String newImage) {
                Property p = repository.findByName(oldName);
                if (p != null) {
                        System.out.println("Updating legacy property: " + oldName + " -> " + newName);
                        p.setName(newName);
                        p.setLocation(newLocation);
                        p.setDescription(newDescription);
                        p.setPricePerNight(newPrice);
                        p.setImageUrl(newImage);
                        repository.save(p);
                }
        }

        private void randomizeProperties(PropertyRepository repository) {
                java.util.List<Property> properties = repository.findAll();
                java.util.Random random = new java.util.Random();

                for (Property p : properties) {
                        // Work Score: 7.8 to 9.8
                        double randomScore = 7.8 + (random.nextDouble() * (9.8 - 7.8));
                        BigDecimal workScore = BigDecimal.valueOf(randomScore).setScale(1,
                                        java.math.RoundingMode.HALF_UP);
                        p.setWorkScore(workScore);

                        // Logic based on work score
                        // "when work score is higher" -> assuming typical high range, using 9.0 as
                        // cutoff consistent with next rule
                        // "if work score is 9+ , then keep power has_power_backup = true"
                        if (workScore.compareTo(new BigDecimal("9.0")) >= 0) {
                                // Wifi: 200 - 300 (multiples of 10)
                                p.setWifiSpeedMbps(200 + (random.nextInt(11) * 10));
                                // Power: true
                                p.setHasPowerBackup(true);
                        } else {
                                // Wifi: 80 - 125 (multiples of 10 -> 80, 90, 100, 110, 120)
                                p.setWifiSpeedMbps(80 + (random.nextInt(5) * 10));
                                // Power: false
                                p.setHasPowerBackup(false);
                        }

                        // Price: 2000 - 9000
                        p.setPricePerNight(BigDecimal.valueOf(2000 + random.nextInt(7001)));
                }
                repository.saveAll(properties);
                System.out.println("Randomized property stats (Score, Wifi, Power, Price).");
        }
}
