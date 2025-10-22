// Plant Data
const plantData = {
    plant1: {
        EnglishName: "Holy Basil",
        NepaliName: "Tulasi",
        ScientificName: "Ocimum tenuiflorum",
        FamilyName: "Lamiaceae/Mints",
        PhysicalFeatures: "(Herb) Holy Basil has aromatic leaves that are oval or lance-shaped, with serrated edges. This plant has slender and branching stems that can grow up to a meter (3 feet) in height. Likewise, Holy Basil produces small, tubular flowers in various colors, including white, pink or purple. The flowers are arranged in dense clusters on upright spikes. Holy Basil also has a well-developed root system with fibrous roots that anchor the plant in the soil and absorb water and nutrients.",
        Importance: "1.  It is used in aiding cough, asthma, cold and other respiratory diseases etc.<br><br>2.  It is also rich in Vitamin C and zinc thus, it acts as a natural immunity booster.<br><br>3.  It has anti-bacterial and anti-viral properties which help to fight infections and reduce fever.<br><br>4.  Dried leaves of this plant are mixed with stored grains to repel insects.",
        FunFact: "Holy Basil is considered as a sacred plant in Hinduism and is revered for its spiritual and medicinal properties. It is very commonly found in South-East Asian households, temples and gardens. In addition to its cultural significance, Holy Basil has a unique fragrance that is often described as a combination of cloves, peppermint and lemon.",
        Image: "images/Tulasi.jpg",
    },
    plant2: {
        EnglishName: "Zonal Geranium",
        NepaliName: "Zonal Geranium",
        ScientificName: "Pelargonium",
        FamilyName: "Geraniaceae",
        PhysicalFeatures: "(Perennial shrub) Zonal geraniums have large, rounded or lobed leaves that are typically dark green in color. Likewise, these plants produce clusters of showy, symmetrical flowers in a wide range of colors. The flowers can be single or double and they come in shades of red, pink, white, salmon, and other vibrant hues. The stems of these plants are typically upright and slightly woody. Similarly, Zonal geraniums have fibrous roots and scented leaves, which can release pleasant aromas when touched or brushed against.",
        Importance: "1.  Zonal geraniums are cultivated as ornamental plants due to their vibrant flowers and attractive foliage.<br><br>2.  These plants have aromatic leaves that can be crushed to release a pleasant fragrance.<br><br>3.  Although, this plant is mostly used for ornamental purposes, it is also used in traditional medicine for the treatment of respiratory infections and cold symptoms.<br><br>4.  Zonal geraniums are well-suited for container gardening. They can be grown in pots, hanging baskets or window boxes adding beauty to balconies and indoor spaces.",
        FunFact: "Zonal geraniums have the ability to emit a pleasant scent when their leaves are touched or brushed. This scent is often described as a combination of various aromas, including rose, lemon, citrus or even hints of mint.",
        Image: "images/ZonalGeranium.jpg",
    },
    plant3: {
        EnglishName: "Welsh Onion",
        NepaliName: "Pyaj",
        ScientificName: "Allium fistulosum",
        FamilyName: "Amaryllidaceae",
        PhysicalFeatures: "(herb)The leaves of Welsh onions long, tubular and hollow. They are dark green in color and have a smooth texture. These plants also have small, elongated bulbs that grow underground. The bulbs are white in color, have a mild onion flavor and are edible. Similarly, Welsh onions have a fibrous root system that helps anchor the plant in the soil and absorb nutrients and water. Likewise, the stalks of these plants can reach a height of 60-90 centimeters(24-36 inches).",
        Importance: "1.  Welsh onions are widely used in various cuisines around the world. The green leaves and white bulbs of it add a fresh and distinctive taste to food. They are commonly used in garnish, salads, stir-fries, soups and many other dishes.<br><br>2.  They are a nutritious addition to meals. They are low in calories but rich in Vitamin C, Vitamin K, folate and potassium. Consuming it can contribute to a well-rounded and healthy diet.<br><br>3.  Welsh onions contain beneficial compounds that possess potential medicinal properties. They have antioxidant, antimicrobial and anti-inflammatory effects, contributing to overall health and well-being.",
        FunFact: "The name “Welsh onion” can be a bit misleading as it does not have a direct connection to Wales. The term “Welsh” is believed to have derived from German word “Welsch” which means “foreign” or “non-native.” It was used to describe plants that were brought to Europe from other regions.",
        Image: "images/Welsh onion.jpg",
    },
    plant4: {
        EnglishName: "Umbrella Palm",
        NepaliName: "",
        ScientificName: "Cyperus alternifolius",
        FamilyName: "Cyperaceae",
        PhysicalFeatures: "(herb) The leaves of Umbrella Palm are long, slender and grass-like which grow in an umbrella-like arrangement at the top of its stem. The stem of this plant is slender, erect and cylindrical. Similarly, Umbrella Palm produces small flowers which are usually brown or green in color. Likewise, Umbrella Palm has rhizomes, which are underground stems that help the plant propagate and spread.",
        Importance: "1.  Umbrella Palm is highly valued as an ornamental plant due to its unique and attractive appearance.<br><br>2.  It is effective in filtration and purification of water. It has the ability to absorb excess nutrients, pollutants and toxins from water bodies, thereby improving water quality.<br><br>3.  The dense root system of Umbrella Palm helps in stabilizing soil and prevent erosion, particularly in areas prone to erosion along water bodies and shorelines.",
        FunFact: "The Umbrella Palm is not actually a palm tree despite its name. It belongs to the Sedge family (Cyperaceae) and is commonly referred to as a palm due to its palm-like appearance with umbrella like arrangement.",
        Image: "images/Umbrellapalm.jpg",
    },
    plant5: {
        EnglishName: "Topped Lavender",
        NepaliName: "",
        ScientificName: "Lavandula stoechas",
        FamilyName: "Lamiaceae",
        PhysicalFeatures: "(Herb)Topped Lavender is a perennial herb that typically grows to a height of 12 to 24 inches. The leaves of Topped Lavender are narrow, elongated and ranging in color from grayish-green to green. The flowers of Tapped Lavender are arranged in dense clusters at the top of long stalks, forming a showy and colorful bloom. Similarly, Topped Lavender emits a pleasant and aromatic scent, which is often described as sweet, floral and herbaceous.",
        Importance: "2. Topped Lavender is highly valued as an ornamental plant due to its attractive appearance and vibrant flowers. It adds beauty, texture and a delightful fragrance to outdoor and indoor spaces.<br><br>2.  In traditional herbal medicine, topped lavender has been used for various purposes. It is believed to have antiseptic, anti-inflammatory and antispasmodic properties.<br><br>3.  The flowers of topped lavender, along with the tops are used as culinary herbs. They are infused in cooking oils, incorporated into desserts, added to beverages or used as a garnish.",
        FunFact: "Topped lavender (Lavandula stoechas) is sometimes referred to as 'Spanish lavender' due to its origin in the Mediterranean region, particularly Spain and Portugal. However, it is interesting to note that topped lavender is not exclusive to Spain, and it can also be found growing in various other countries with suitable climates around the world. So, despite the name, topped lavender has a global presence beyond Spain.",
        Image: "images/Topped lavender.jpg",
    },
    plant6: {
        EnglishName: "Mugwort",
        NepaliName: "Titepati",
        ScientificName: "Artemisia vulgaris",
        FamilyName: "Asteraceae",
        PhysicalFeatures: "(Herb) Mugwort is a perennial herbaceous plant that typically grows to a height of 60 to 150 centimeters. It has an erect and bushy growth habit. Similarly, the leaves of Mugwort are alternate, deeply lobed, and fern-like in appearance and are dark green on the upper surface and lighter underneath. Likewise, Mugwort has a sturdy and rigid stem that is grooved and often reddish or purplish in color. It also has a creeping rhizomatous root system, which allows it to spread and form dense colonies over time.",
        Importance: "1.  Mugwort leaves have been used in certain culinary traditions, particularly in East Asian cuisines. They can be added to dishes as flavoring agents or used for wrapping foods before cooking.2.  <br><br>The strong aroma of mugwort has been found to repel certain insects, including mosquitoes and moths. Some people use dried mugwort leaves as natural insect repellents or incorporate them into homemade repellent formulations.<br><br>3.  It is believed to have various health benefits, such as promoting digestion, relieving menstrual discomfort, and aiding in relaxation.",
        FunFact: "Mugwort is known for its connection to dreams and vivid experiences. In some cultures, Mugwort is believed to enhance dreaming and increase the intensity of dreams. It has been used historically as a dream herb, with people placing Mugwort under their pillows or using it in herbal pillows to promote more vivid and lucid dreams. Mugwort's association with dreams has made it a subject of interest in folklore, literature, and mystical practices throughout history.",
        Image: "images/Titepati.jpg",
    },
    plant7: {
        EnglishName: "Thimble Cactus",
        NepaliName: "Madhyakalin Cactus",
        ScientificName: "Mammillaria gracilis",
        FamilyName: "Cactaceae",
        PhysicalFeatures: "(Herb) Thimble cacti are small to medium-sized cacti, typically growing up to 10-15 centimeters in height and 6-8 centimeters in diameter. The surface of the thimble cactus is covered in closely spaced tubercles. These tubercles are cone-shaped or cylindrical and arranged in a spiral pattern around the stem. Similarly, Thimble cacti have a dense covering of spines on their tubercles. The spines are usually straight, needle-like, and vary in color from white to yellow or brown. Likewise, Thimble cacti produce small, bell-shaped flowers that emerge from the space between the tubercles.",
        Importance: "1.  Thimble cactus is highly valued for its ornamental appeal. Its compact size, attractive tubercles, and spines make it a popular choice for cactus collectors and enthusiasts.<br><br>2.  It is often used in educational settings for learning about cacti and desert ecosystems.<br><br>3.  Thimble cacti, like other cacti, play a role in their native ecosystems. They provide habitat and food sources for various small animals, insects, and birds.",
        FunFact: "Thimble cactus is known for its ability to produce beautiful flowers that open for a very short duration. The flowers typically bloom for only a day or two, usually in the morning, and then close by the evening.",
        Image: "images/Thimble Cactus.jpg",
    },
    plant8: {
        EnglishName: "Bay Leaf",
        NepaliName: "Tejpatta",
        ScientificName: "Cinnamomum tamala",
        FamilyName: "Lauraceae",
        PhysicalFeatures: "(Tree) Bay leaf comes from a medium-sized evergreen tree. It can grow up to 15 to 20 meters in height, with a trunk diameter of about 40 to 60 centimeters. Bay leaf has a strong and aromatic fragrance. When crushed or dried, the leaves emit a pleasant, spicy aroma. Similarly, the upper surface of the leaves of Bay Leaf is glossy and dark green, while the underside is lighter in color. The leaves are typically 5 to 12 centimeters long and 2 to 4 centimeters wide.",
        Importance: "1. Bay leaf is a widely used spice in Indian cuisine, especially in dishes from the southern regions. It is known for its strong, aromatic flavor that adds depth and richness to curries, stews and other savory dishes.<br><br>2.  Bay leaf has been used in traditional medicine systems for its potential health benefits. It is believed to have antibacterial, anti-inflammatory, and digestive properties.<br><br>3.  The strong and pleasant fragrance of Bay leaf makes it useful in aromatherapy and perfumery.<br><br>In some cultures, Bay leaf holds cultural and ritual significance. It is used in religious ceremonies, festivals, and as an offering to deities.",
        FunFact: "In ancient Greece and Rome, bay leaves were used as a symbol of honor and success. They were worn by emperors, scholars, heroes, poets, and Olympians.",
        Image: "images/Tejpatta.jpg",
    },
    plant9: {
        EnglishName: "Tea Rose",
        NepaliName: "Chiya Gulab",
        ScientificName: "Rosa × odorata",
        FamilyName: "Rosaceae",
        PhysicalFeatures: "(Shrub) Tea roses are known for their large, showy flowers that come in various colors, including shades of pink, red, white, and yellow. The flowers are typically double or semi-double, with multiple layers of petals. The tea rose is a woody shrub with thorny stems. Similarly, the stems are covered in small, sharp thorns or prickles. Likewise, the leaves of the tea rose are typically dark green and glossy and are composed of multiple leaflets arranged along a central stem.",
        Importance: "1. Tea roses are widely cultivated and appreciated for their ornamental beauty. Their large, fragrant flowers and variety of colors make them popular choices for gardens and floral arrangements.<br><br>2.  It is known for its delightful fragrance. The essential oils extracted from it are used in the production of perfumes, soaps, and other cosmetics.<br><br>3.  Roses, including tea roses, have long held symbolic meanings in various cultures. They are often associated with love, beauty, romance and are also are commonly used in weddings, anniversaries, and other special occasions as symbols of affection and celebration.",
        FunFact: "The first man on Earth was Adam according to Christianity and the first Tea Rose was named after him. Tea rose or Adam was given a unique and separate botanical name. It was Tea Scented China Rose with the scent of a newly opened choicest tea from China. As time passed by, the name was shortened into Tea Rose.",
        Image: "images/Tea rose.jpg"
    },
    plant10: {
        EnglishName: "Swiss Cheese Plant",
        NepaliName: "Monstera Plant",
        ScientificName: "Monstera deliciosa",
        FamilyName: "Araceae",
        PhysicalFeatures: "(Evergreen tropical vines and shrubs) The leaves of the Swiss cheese plant are large, glossy, and heart-shaped when young. As they mature, they develop distinct splits and holes, giving them a unique and characteristic appearance resembling Swiss cheese. Similarly, the stems of the Swiss cheese plant are thick, green, and aerial. Likewise, the Swiss cheese plant produces long, aerial roots that grow from the stems. In its natural habitat, the Swiss cheese plant can grow quite large, with leaves reaching up to 60 cm in length.",
        Importance: "1.  The Swiss cheese plant is widely cultivated as an ornamental plant due to its unique physical appearance. The large leaves with splits and holes make it a popular choice for indoor gardens, offices, and tropical-themed landscapes.<br><br>2.  Like many other houseplants, the Swiss cheese plant contributes to improving indoor air quality by filtering and purifying the air.",
        FunFact: "The natural splits and holes in the leaves of the Swiss cheese plant serve a purpose beyond aesthetics. In their native rainforest habitat, these fenestrations allow sunlight to pass through the dense canopy, enabling the plant to thrive on the forest floor. The holes in the leaves help to reduce wind resistance, allowing the leaves to withstand strong winds without getting damaged.",
        Image: "images/swiss.jpg"
    },
    plant11: {
        EnglishName: "Snake Plant",
        NepaliName: "Sarpindra",
        ScientificName: "Sansevieria trifasciata",
        FamilyName: "Sansevieria trifasciata",
        PhysicalFeatures: "(Perennial Herb) Snake plants can vary in size, ranging from small, compact varieties to larger specimens. On average, the leaves can grow between 60 to 120 centimeters in height. The leaves of a snake plant are long, upright and are generally dark green with light green or gray-green horizontal striping. Similarly, Snake plants have rhizomes (underground stems), from which roots and new shoots emerge. While snake plants can produce flowers, it is not common for them to bloom when grown indoors. The flowers are typically small and appear on long stalks rising from the center of the plant.",
        Importance: "1.  Snake plants are known for their ability to improve indoor air quality. They absorb these harmful substances and release oxygen, making them excellent natural air purifiers.<br><br>2.   It is also cultivated for its ornamental properties. It has attractive leaves with various patterns and colors, making it visually appealing as houseplants.<br><br> Snake plants also have additional health benefits, such as improving sleep quality by releasing oxygen at night and reducing headaches, eye irritation, and respiratory symptoms associated with indoor air pollution.",
        FunFact: "Snake plants are not only known for their air-purifying properties but also for their ability to release oxygen at night. Most plants release oxygen during the day through photosynthesis, but snake plants perform a type of photosynthesis called crassulacean acid metabolism. This adaptation allows them to store carbon dioxide during the day and release oxygen at night, making them ideal bedroom companions as they continue to emit oxygen even when you sleep. This unique behavior earned them the nickname 'bedroom plant' or 'oxygen plant.'",
        Image: "images/snake.jpg"
    },
    plant12: {
        EnglishName: "Chir Pine",
        NepaliName: "Khote Salla",
        ScientificName: "Pinus roxburghii",
        FamilyName: "Pinaceae",
        PhysicalFeatures: "(Tree) Salla trees are large and can reach heights of up to 35-40 meters or even taller. Its trunk is straight and cylindrical and can have a diameter of up to 2-3 meters or more. Similarly, the leaves are simple, alternate, and spirally arranged. They are large, leathery, with a shiny dark green upper surface and a lighter green lower surface. Likewise, the wood of the pine tree is highly valued for its strength and durability. It is reddish-brown in color and has excellent timber qualities.",
        Importance: "1.  Salla wood is commonly used in construction, furniture making, flooring, etc. The timber is known for its excellent quality and is an important economic resource.<br><br>2.  Some parts of the pine tree including the bark, leaves, and resin, have been used in traditional medicines. They are believed to have anti-inflammatory, antimicrobial, and antiseptic properties.<br><br>3.  The widely spread root system of these trees help in preventing soil erosion and stabilizing slopes mainly in Hilly and forested regions.",
        FunFact: "Sal trees are known for their ability to produce a natural resin which can be tapped to produce turpentine, which has a distinct, pleasant smell and is widely used in paints, varnishes, and even traditional medicine!",
        Image: "images/Pine.jpg"
    },
    plant13: {
        EnglishName: "Stinging Nettle",
        NepaliName: "Sisnu",
        ScientificName: "Urtica dioica",
        FamilyName: "Urticaceae",
        PhysicalFeatures: "(Herb) The leaves of Stinging Nettle heart-shaped and are covered with tiny, hollow stinging hairs that can cause a stinging sensation upon contact. They have a dark green color and a rough texture. Likewise, the stems of Stinging Nettle are erect and are covered with stinging hairs similar to the leaves. The stems can grow up to several feet in height. Stinging Nettle has a fibrous root system structure that spreads horizontally underground. The roots are yellowish in color.",
        Importance: "1.	Stinging Nettle is used in traditional medicine. It is believed to have anti-inflammatory, antioxidant, and anti-allergic properties.<br><br>2.	Stinging Nettle is highly nutritious and is a good source of vitamin A, C and K and some minerals such as iron, calcium, and magnesium.<br><br>3.	Stinging Nettle leaves are known for their unique flavor and are valued for their culinary versatility.",
        FunFact: "When the leaves are cooked or dried, the stinging hairs lose their sting, making the plant safe to handle and consume. Stinging Nettle is known for its rich nutritional profile, including high levels of vitamins, minerals, and antioxidants, making it a nutritious and interesting addition to certain culinary preparations.",
        Image: "images/Sisnu.jpg"
    },
    plant14: {
        EnglishName: "Himalayan Cypress/ Black Juniper",
        NepaliName: "Dhupi",
        ScientificName: "Cupressus torulosa",
        FamilyName: "Cupressaceae",
        PhysicalFeatures: "(Tree) Himalayan cypress has a conical or pyramidal shape, with a broad base which is mostly trimmed to unique shapes for ornamental purposes. The bark of Himalayan cypress tree is thick, fibrous, and reddish-brown or grayish-brown in color. These trees are typically tall, with different plants having different height. They usually grow up to 35 metres tall. It is known for being lightweight, soft, and fragrant. Similarly, this Cypress tree produces small, oval-shaped cones. These cones contain the tree's seeds and can vary in size.",
        Importance: "1.	Himalayan Cypress is highly valued for its durability, strength, and natural resistance to decay and rot. It is used in various applications, such as construction, woodworking, furniture, cabinetry, flooring, and fences.<br><br>2. These trees can be trimmed into various unique shapes. Thus, they help in indoor and outdoor architecture as well.<br><br>3. The Himalayan Cypress trees have historical and cultural significance in many regions. They have been used in traditional medicine, herbal remedies, and cultural ceremonies.",
        FunFact: "The bark of the Himalayan Cypress has a unique and interesting characteristic. When the outer layer of the bark is peeled off or damaged, the inner layer reveals a vibrant reddish-brown color. This distinct coloration adds to the visual appeal of the tree and makes the Himalayan Cypress stand out among other trees in the forest.",
        Image: "images/Dhupi.png"
    },
    plant15: {
        EnglishName: "Sago Palm",
        NepaliName: "",
        ScientificName: "Cycas revoluta",
        FamilyName: "Cycadaceae",
        PhysicalFeatures: "(Tree) The Sago Palm has a cylindrical trunk that can grow up to 3 meters tall. The trunk is covered with old leaf bases, giving it a rough texture. Similarly, the leaves of the Sago Palm are large and feather-like. The leaves can reach lengths of 60 to 120 centimeters. Likewise, the Sago Palm has a fibrous root system that helps anchor the plant and absorb water and nutrients from the soil.",
        Importance: "1.	Sago Palms are widely valued as ornamental plants due to their attractive appearance.  It is often used in gardens, landscapes, and indoor spaces.<br><br>2. The Sago Palm is well adapted to dry and arid conditions. It is highly drought-tolerant and can survive in regions with limited water availability.<br><br>3. The starch-rich pith of the Sago Palm's trunk, known as 'sago', can be processed and used as a food ingredient.",
        FunFact: "Despite its name, the Sago Palm is not actually a true palm. It is a cycad, a primitive plant that has existed for millions of years. Cycads are often referred to as 'living fossils' because they have remained relatively unchanged for millions of years and are considered one of the oldest living plant lineages on Earth.",
        Image: "images/Sago palm.jpg"
    },
    plant16: {
        EnglishName: "Red Vein Abutilon",
        NepaliName: "",
        ScientificName: "Abutilon pictum",
        FamilyName: "Malvaceae",
        PhysicalFeatures: "(Shrub) Red Vein Abutilon can reach height of 1.5 to 3 meters when fully mature. The leaves of Red Vein Abutilon are generally heart-shaped with medium to dark green color and have prominent red veins that give the plant its common name. The flowers of Red Vein Abutilon are bell-shaped and have a base color ranging from pale yellow to light orange or peach, and striking red veins running through the petals. ",
        Importance: "1.	Red Vein Abutilon is highly valued for its ornamental beauty. Its attractive flowers with red veins create a striking visual display, making it a desirable choice for gardens, landscapes, and ornamental plantings.<br><br>2. In some traditional medicinal practices, various parts of the Red Vein Abutilon plant are used for their potential medicinal properties. They are believed to have anti-inflammatory, antioxidant, and other beneficial effects.<br><br>3. Red Vein Abutilon, like other plants, may hold cultural and symbolic significance in different regions. It can be associated with traditional beliefs, rituals, and ceremonies. In some cultures, the flowers may symbolize beauty, love, or other virtues.",
        FunFact: "The flowers of the Red Vein Abutilon are not only visually striking but also have an interesting characteristic. They are known to change color as they age. When the flowers first open, they typically have a lighter base color with distinct red veins. However, as the flowers mature, the base color intensifies, deepening into shades of orange or peach.",
        Image: "images/redvein.jpg"
    },
    plant17: {
        EnglishName: "Purple Heart",
        NepaliName: "",
        ScientificName: "Tradescantia pallida",
        FamilyName: "Commelinaceae (Spiderworts)",
        PhysicalFeatures: "(Herb) The stems of the Purple Heart plant are trailing, making it suitable for hanging baskets. Purple Heart plants produce small, three-petaled flowers which are usually pale pinkish-purple in color. The height of this plant can vary from 30 to 45 centimetres depending on growing conditions and care. The Purple Heart plant has a fibrous root system. The roots of the Purple Heart plant are efficient at absorbing moisture and nutrients from the soil.",
        Importance: "1.	The Purple Heart plant is highly valued for its striking purple foliage. It is commonly used as an ornamental plant in landscaping, gardens, and indoor spaces.<br><br>2. Like other plants, the Purple Heart plant contributes to a healthier environment. It absorbs carbon dioxide and releases oxygen, helping to improve air quality.<br><br>3. Due to its trailing stems and ability to spread, the Purple Heart plant can be used for erosion control on slopes or areas prone to soil erosion.",
        FunFact: "The Purple Heart plant is not only known for its vibrant purple foliage but also for its ability to regenerate and propagate easily. Even if you accidentally break off a piece of a Purple Heart plant, it has a high chance of rooting and growing into a new plant. The stem cuttings can be placed in water or directly in well-draining soil, and they will often develop roots and continue to grow.",
        Image: "images/purpleheart.jpg"
    },
    plant18: {
        EnglishName: "Pumpkin",
        NepaliName: "Pharsi",
        ScientificName: "Cucurbita pepo",
        FamilyName: "Cucurbits",
        PhysicalFeatures: "(Creeper) Pumpkin plants have vines that grow along the ground or climb on nearby structures or vegetation. The vines can extend several meters in length. The pumpkin plant has large, broad leaves that are typically green in color and have a rough texture and can reach sizes of up to 30 centimetres in diameter. The most recognizable feature of the pumpkin plant is, of course, the pumpkin itself. Pumpkins come in various shapes, sizes, and colors.",
        Importance: "1.	Pumpkins are widely consumed as a food source. It is used in various culinary applications, including soups, stews, desserts, etc.<br><br>2. Pumpkins are a good source of vitamins A and C, which are beneficial for eye health, immune function, and overall well-being. <br><br>3. Pumpkin seeds are pressed to extract oil, which is used in cooking, cosmetics, and traditional medicine. Pumpkin seed oil has a rich flavor and is often used as a salad dressing.",
        FunFact: "The largest pumpkin ever recorded weighed over 1,179 kilograms. This pumpkin was grown by Mathias Willemijns of Belgium in 2016 and set a new world record. To put it into perspective, that's equivalent to the weight of around 10 small cars or 70 adult humans!",
        Image: "images/Pumpkin.jpg"
    },
    plant19: {
        EnglishName: "Primrose Jasmine",
        NepaliName: "",
        ScientificName: "Jasminum mesnyi",
        FamilyName: "Oleaceae",
        PhysicalFeatures: "(Shrub) Primrose Jasmine reaches a height of around 1 to 2 meters and has a similar spread. The bark of the Primrose Jasmine is relatively smooth and light brown in color. On older stems, the bark may develop a slightly rough texture. The Primrose Jasmine produces bright yellow, trumpet-shaped flowers that are about 2 to 3 centimeters in diameter. One of the notable features of the Primrose Jasmine is its pleasant fragrance. The flowers emit a sweet, delicate scent that adds to the overall appeal of the plant.",
        Importance: "1.	The Primrose Jasmine is primarily valued for its attractive yellow flowers and pleasant fragrance. It is commonly used as an ornamental plant in gardens, parks, and landscapes to add beauty and visual appeal.<br><br>2. Some people cultivate the plant specifically for its fragrance, and the flowers are used to create perfumes, essential oils, and scented products.<br><br>3. The Primrose Jasmine holds cultural significance in some regions where it is grown. It may be associated with traditional beliefs, rituals, or customs and used in religious ceremonies or festivals.",
        FunFact: "The Primrose Jasmine is sometimes referred to as 'The Sunshine of the Winter' due to its ability to bloom during the colder months. While many other plants go dormant or produce fewer flowers in winter, the Primrose Jasmine defies the season by showcasing its bright yellow blossoms.",
        Image: "images/Primrose Jasmine.jpg"
    },
    plant20: {
        EnglishName: "Pot-marigold",
        NepaliName: "Asarfi phool",
        ScientificName: "Calendula officinalis",
        FamilyName: "Asteraceae",
        PhysicalFeatures: "(Herb) Pot marigold plants can vary in height, but they typically reach a height of about 30 to 60 cm. The flowers of this plant are large with vibrant colors ranging from yellow to orange. They have a daisy-like appearance, with layers of overlapping petals forming a central circle. The stems branching out from the base are typically green. They are usually slightly rough to the touch. The leaves are arranged alternately along the stems and have a slightly hairy texture. Likewise, Pot marigold flowers have a distinct aromatic scent.",
        Importance: "1.	The petals of pot marigold are edible and can be used as a colorful decoration in salads, soups, and other dishes. They have a slightly peppery flavor and are also used in soups, meat and rice dishes as well.<br><br>2. The yellow and orange petals of pot marigold can be used to produce natural dyes. They can be boiled to extract color and used to dye fabrics, yarns, and other materials.<br><br>3. Pot marigold flowers are commonly used in floral arrangements and decorations due to their bright and cheerful colors. They are often included in bouquets, garlands, and wreaths for festive occasions and celebrations.",
        FunFact: "Pot marigold flowers have a unique quality known as 'circadian rhythm.'' This means that the flowers open and close their petals in response to the time of day. In the morning, when the sunlight intensity is low, the flowers open up, displaying their vibrant petals to attract pollinators. As the day progresses and the sunlight becomes more intense, the flowers close up to protect themselves from excessive heat and potential damage.",
        Image: "images/Pot marigold.jpg"
    },
    plant21: {
        EnglishName: "Poinsettia",
        NepaliName: "Lalupate",
        ScientificName: "Euphorbia pulcherrima",
        FamilyName: "Spurges",
        PhysicalFeatures: "(Shrub) The most recognizable feature of the poinsettia are its bracts, which are often mistaken for petals. The bracts are large, colorful that come in various shades, including red, pink, white and yellow. The size of Poinsettia is typically around 60 to 120 centimeters in height, but they can grow taller in their natural habitat. Similarly, the flowers of Poinsettia are small and yellow in color and are located at the centre of the bracts.",
        Importance: "1.	Poinsettias are widely cultivated as ornamental plants, particularly during the holiday season. Their vibrant bracts in shades of red, pink, white, and other colors make them popular for festive decorations.<br><br>2.	Poinsettias have a long history of use in traditional medicine. Some cultures have utilized different parts of the plant for medicinal purposes, such as treating fevers, skin disorders, and dental issues. However, it's important to note that poinsettias contain a milky sap that can be mildly toxic and cause skin irritation or digestive discomfort if ingested.<br><br>3.	Poinsettias have become closely associated with celebrations in many cultures. In some traditions, they are used to decorate homes, religious sites, and public spaces.",
        FunFact: "Poinsettias are photoperiodic plants, meaning their flowering is triggered by the length of daylight. In order to produce their colorful bracts, poinsettias require a specific period of darkness each day. To initiate blooming, poinsettias need at least 12 to 14 hours of uninterrupted darkness for several weeks. The specific light requirements highly impact their flowering schedule!",
        Image: "images/Poinsettia.jpg"
    },
    plant22: {
        EnglishName: "Polka Dot Plant",
        NepaliName: "",
        ScientificName: "Hypoestes phyllostachya",
        FamilyName: "Acanthaceae",
        PhysicalFeatures: "(Herb) Polka Dot Plants are relatively small in size, making them suitable for indoor cultivation. They usually reach a height of around 5 to 30 cm, although they can grow slightly taller under optimal conditions. Similarly, the leaves of the Polka Dot Plant, which are the most striking feature of this plant, are generally oval in shape and have a soft, hairy texture. The leaves are typically green, but what makes this plant unique are the colorful spots or dots that cover the leaf surface.",
        Importance: "1.	Polka Dot Plants are commonly grown as houseplants due to their attractive and colorful foliage. Their polka dot-patterned leaves bring a lively and eye-catching element to indoor spaces, making them popular choices for adding visual interest and beauty.<br><br>2.	Polka Dot Plants contribute to indoor air purification by filtering out toxins and improving air quality.<br><br>3.	The leaves of the Polka Dot Plant can be used for natural dyeing projects. The vibrant colors and patterns on the leaves can transfer onto fabrics, creating unique and visually appealing patterns.",
        FunFact: "The Polka Dot Plant is sometimes referred to as the 'freckle face' plant due to its unique leaf patterns. Just like freckles on human skin, the Polka Dot Plant's leaves are adorned with small spots or dots of various colors, including pink, red, white, and even purple. These spots give the plant a playful and whimsical appearance, earning it the endearing nickname of 'freckle face' among plant enthusiasts.",
        Image: "images/Polka dot plant.jpg"
    },
    plant23: {
        EnglishName: "Pepinomelom",
        NepaliName: "",
        ScientificName: "Solanum muricatum",
        FamilyName: "Solanaceae/Nightshade",
        PhysicalFeatures: "(Shrub) The size of the pepino melon plant can vary, but it typically reaches a height of about 60 to 120 centimeters. Similarly, the flowers of the pepino melon are small and bell-shaped. They are typically white or pale purple and can be found in clusters along the stems. The fruit of the pepino melon is the most notable feature. It is oval-shaped, with a smooth and waxy skin that can range in color from yellow to pale green or even purple. The fruit is typically about 5 to 10 centimeters in length.",
        Importance: "1.	The pepino melon is mainly grown for its fruit, which is enjoyed fresh or used in various culinary applications. When ripe, the sweet and juicy flesh of the pepino melon can be eaten raw, similar to other melons.<br><br>2.	In traditional medicine, certain parts of the pepino melon plant have been used for their potential medicinal properties. For example, the leaves have been used topically as a poultice for skin conditions.<br><br>3.	Pepino melons are a good source of vitamins A and C, as well as dietary fiber. They also contain minerals like potassium and calcium.",
        FunFact: "The pepino melon is sometimes referred to as the 'melon pear' due to its unique combination of flavors. When fully ripe, the pepino melon has a taste that is often described as a cross between a melon and a pear. This interesting blend of flavors gives the pepino melon a distinctive and delightful taste that sets it apart from other melon varieties.",
        Image: "images/Pepinomelon.jpg"
    },



    plant24: {
        EnglishName: "Paper flower",
        NepaliName: "",
        ScientificName: "Bougainvillea",
        FamilyName: "Nyctaginaceae/ Four O'Clock family",
        PhysicalFeatures: "(Shrub) One of the most prominent features of Bougainvillea is its colorful bracts. These are modified leaves that surround the small, inconspicuous flowers. The bracts are responsible for the plant's vibrant and striking appearance. The true flowers of Bougainvillea are small and white, often located in the center of the colorful bracts. Similarly, the leaves of this plant are generally small to medium-sized, simple, and oval in shape. The leaves are typically green, but their color can vary slightly depending on the variety and growing conditions.",
        Importance: "1. One of the primary uses of Bougainvillea is as an ornamental plant. Its vibrant and showy bracts make it a popular choice for gardens, landscapes, and outdoor decor.<br><br>2.	When grown as a climbing plant, Bougainvillea can serve as an effective privacy screen by covering walls or fences with its dense foliage and colorful bracts.<br><br>3. In some regions, the bracts of Bougainvillea have been used to produce natural dyes for textiles and crafts.",
        FunFact: "The colorful 'flowers' that we associate with Bougainvillea are not actually its true flowers. The vibrant, petal-like structures that we see are called bracts, and they surround the small, inconspicuous true flowers. These bracts are modified leaves that serve to attract pollinators to the true flowers, which are nestled within. The vivid bracts are what give Bougainvillea its stunning and showy appearance, and they come in various colors, making the plant a favorite for adding splashes of color to gardens and landscapes.",
        Image: "images/bouginvillea.JPG"
    },
    plant25: {
        EnglishName: "Bottle brush",
        NepaliName: "",
        ScientificName: "Callistemon",
        FamilyName: "Myrtaceae",
        PhysicalFeatures: "(Tree)The most distinctive feature of bottlebrush plants is their cylindrical flower spikes that resemble a bottle brush. These spikes are composed of numerous small individual flowers tightly packed together. The individual flowers on the spikes are small and tubular in shape. Bottlebrush plants typically have evergreen leaves that are narrow, lance-shaped, and arranged alternately along the stems. The leaves are usually dark green and glossy, contributing to the plant's attractive foliage. Bottlebrush trees can range in size from a few feet to several meters in height.",
        Importance: "1.	One of the primary uses of bottlebrush plants is as ornamental additions to gardens and landscapes. Their unique cylindrical flower spikes and attractive foliage make them popular choices for adding color and visual interest to outdoor spaces.<br><br> 2. The nectar-rich flowers of bottlebrush plants attract various pollinators, including bees, butterflies, and nectar-feeding birds. This makes them valuable contributors to local ecosystems and biodiversity.",
        FunFact: "The name 'bottlebrush' is derived from the plant's unique flower spikes, which resemble the shape of a traditional bottle-cleaning brush. The cylindrical flower spikes with numerous small flowers clustered around the stem create a brush-like appearance, leading to the common name 'bottlebrush'. This distinctive feature not only adds to the plant's visual appeal but also gives it a memorable and fitting name that reflects its appearance in nature.",
        Image: "images/bottlebrush.png"
    },
    plant26: {
        EnglishName: "Aloe vera",
        NepaliName: "Ghew Kumari",
        ScientificName: "Aloe barbadensis miller",
        FamilyName: "Asphodelaceae",
        PhysicalFeatures: "(Shrub)Aloe vera typically grows in a rosette form, with thick, fleshy leaves clustered around a central point. The leaves emerge from a basal stem or base. The leaves are succulent, meaning they are thick and fleshy, designed to store water. Similarly, Aloe vera has a shallow root system designed to quickly absorb water after rain or irrigation. This system helps the plant take advantage of infrequent water availability.",
        Importance: "1.	Aloe vera gel is renowned for its soothing and moisturizing properties. It's used to treat various skin issues, such as sunburn, minor burns, rashes, cuts, and insect bites. It can also help alleviate dry skin.<br><br>2. The gel of Aloe vera contains compounds that are believed to accelerate wound healing. It can be used to aid in the healing process of minor wounds, cuts, and abrasions.<br><br>3. Aloe vera gel is used in hair care products to promote hair health, reduce dandruff, soothe an itchy scalp, and add shine to hair.<br><br> 4. 4.	Aloe vera juice, extracted from the inner leaf, is consumed for potential digestive benefits. It's believed to support digestion, alleviate constipation, and promote gut health.",
        FunFact: "NASA has included Aloe vera in its list of air-purifying plants. Aloe vera is not only known for its skincare and healing properties but also for its ability to help improve indoor air quality. It's effective at removing pollutants like formaldehyde and benzene from the air, making it a natural air purifier. So, having an Aloe vera plant in your home not only offers potential skincare benefits but can also contribute to a healthier indoor environment!",
        Image: "images/aloevera.jpg"
    },
    plant27: {
        EnglishName: "Century plant",
        NepaliName: "",
        ScientificName: "Agave americana",
        FamilyName: "Asparagaceae",
        PhysicalFeatures: "(Herb)The leaves are the most prominent feature of the plant. They are large, broad, and lance-shaped, with sharp points at the tips. The leaves of Agave americana are often bluish-green or grayish-green and, the leaf margins are serrated with teeth or small spines along the edges. The leaf margins in some species are of light-yellow color. ",
        Importance: "1.	Agave americana is widely cultivated as an ornamental plant in gardens and landscapes due to its striking and architectural appearance. Its large rosette of spiky leaves adds unique visual interest to outdoor spaces.<br><br>2. The fibers extracted from the leaves of Agave americana are used to make ropes, mats, baskets, and various woven items. The strong and durable fibers made it a valuable resource for practical purposes.",
        FunFact: "Despite its common name 'Century Plant,' Agave americana does not actually take a century to flower. While it's a slow-growing plant, it typically takes between 10 to 30 years for it to bloom, depending on growing conditions. When it does flower, it sends up an impressive tall stalk that can reach up to 20 feet (6 meters) or more, showcasing a spectacular display of yellow flowers. After this grand display, the main plant dies, having completed its life cycle. However, by this time, it usually has produced several 'pups' or offsets, which will continue to grow and eventually flower in the future.",
        Image: "images/centuryplant.jpg"
    },
    plant28: {
        EnglishName: "African marigold",
        NepaliName: "",
        ScientificName: "Tagetes erecta",
        FamilyName: "Asteraceae",
        PhysicalFeatures: "(Herb)African marigolds are relatively tall annual plants, often growing to heights of 30 to 90 centimeters or even taller, depending on the variety and growing conditions. Similarly, the leaves of African marigolds are dark green, pinnate (feather-like), and arranged alternately along the stems. They can vary in size and shape, with serrated edges. African marigolds have large, showy flower heads and the flowers come in a range of vibrant colors, including shades of yellow, orange, and sometimes red.",
        Importance: "1. African marigolds are widely cultivated as ornamental plants in gardens, landscapes, and containers due to their vibrant and large flower heads. They add a splash of color and beauty to outdoor spaces.<br><br>2. The bright and colorful blooms of African marigolds are often used in floral arrangements for various occasions, including weddings, festivals, and events.<br><br>3. The marigold is one of the most well-known insect-repelling plants and with good reason — they have a scent that will keep pests like mosquitoes, nematodes like cabbage worms, and other pests away.<br><br>4. The petals of some marigold varieties can be used to extract natural dyes for textiles and crafts.",
        FunFact: "The vibrant flowers of African marigolds aren't just visually appealing—they also have a culinary use! While not as commonly used as other edible flowers, the petals of African marigolds are considered safe to eat and can be used to add a touch of color and flavor to various dishes. The petals have a slightly citrusy and tangy flavor, making them a unique and decorative addition to salads, desserts, and even beverages. Just remember to use them sparingly and ensure that the flowers you use are grown without pesticides or chemicals.",
        Image: "images/african marigold.jpg"
    },
    plant29: {
        EnglishName: "Tailed Maidenhair",
        NepaliName: "",
        ScientificName: "Adiantum caudatum",
        FamilyName: "Pteridaceae",
        PhysicalFeatures: "(Shrub)The leaves of Adiantum caudatum are finely divided and feathery in appearance. They are composed of numerous small leaflets that give the plant a delicate look. The black or dark-colored stems of this fern are slender and rough, growing upright. Similarly, these plants are typically a small to medium-sized fern, reaching a height of about 30 to 60 cm. ",
        Importance: "1. Adiantum caudatum is primarily grown for its ornamental value. It is often used in gardens, landscapes, and indoor settings to add a touch of beauty and charm.<br><br>2.	It is often used in gardens, landscapes, and indoor settings to add a touch of beauty and charm.<br><br>3.	Tailed Maidenhair Ferns like other house plants, can contribute to indoor air purification by removing certain toxins and increasing humidity.",
        FunFact: "A fun fact about the Tailed Maidenhair Fern, is that it is often referred to as the 'Walking Maidenhair Fern.' The plant reproduces by dropping spores from the undersides of its fronds. When the spores are released and land on suitable growing conditions, new ferns can sprout. As a result, over time, this fern can seemingly 'walk' and spread to new locations as the spores establish themselves and grow into new plants.",
        Image: "images/tailed maidenhair.jpg"
    },
    plant30: {
        EnglishName: "Field Sowthistle",
        NepaliName: "",
        ScientificName: "Sonchus arvensis",
        FamilyName: "Daisy family",
        PhysicalFeatures: "(Herb)Field Sowthistle produces bright yellow, daisy-like flowers. The flower heads are typically 2.5 to 5 cm in diameter. The stem of Sonchus arvensis is erect, usually hairless, and can grow to varying heights, ranging from a few inches to several feet, depending on environmental conditions. The leaves of Field Sowthistle are typically lobed, lance-shaped and are generally green and sometimes covered with fine hairs.",
        Importance: "1. Some people have consumed young leaves and stems of Sonchus arvensis as a leafy green vegetable, particularly in times of food scarcity. When properly prepared, these parts can be edible and a source of nutrition.<br><br>2. As a deep-rooted plant, Field Sowthistle can help improve soil structure and nutrient cycling in some cases.",
        FunFact: "A fun fact about Sonchus arvensis is that it's sometimes referred to as 'Hare's Colwort' because of the belief that hares and rabbits are particularly fond of this plant and often consume it as part of their diet.",
        Image: "images/Fieild Sowthistle.jpg"
    },
    plant31: {
        EnglishName: "Tropical Soda Apple",
        NepaliName: "Kaande Bhantaa",
        ScientificName: "Solanum viarum",
        FamilyName: "Solanaceae/Nightshade",
        PhysicalFeatures: "(Shrub)It is a woody shrub or small tree that can grow up to several meters in height. It typically has a multi-branched, bushy growth form. The leaves are alternately arranged along the stems and are typically large (10 to 20 cm). Similarly, the flowers of Solanum viarum are white to pale yellow in color and have five lobes. Likewise, the fruit is a round to slightly oval berry, initially green and turning yellow when ripe and contains numerous seeds.",
        Importance: "1. Solanium viarum is not edible and is considered toxic to humans and livestock. There are generally no benefits of this plant.",
        FunFact: "Efforts to control Tropical Soda Apple have led to innovative uses for the plant. In some regions, such as Florida, researchers have explored the use of biological control agents, such as specific insects that feed on the weed. These insects have been introduced to help manage and reduce the population of Tropical Soda Apple.",
        Image: "images/Tropical Soda Apple.jpg"
    },
    plant32: {
        EnglishName: "Tree tomato",
        NepaliName: "Rukh Tamatar",
        ScientificName: "Solanum betaceum",
        FamilyName: "Solanaceae/Nightshade",
        PhysicalFeatures: "(Tree)The plant grows as a small tree, reaching heights of 3 to 4.5 meters. It has a central trunk with branches and a canopy of leaves. Tree tomato fruits are typically oval or egg-shaped and can vary in size, typically measuring about 5 to 10 cm in length and are mostly red in color. Similarly, the tree tomato plant has large, simple leaves that are dark green and smooth.",
        Importance: "1. Tree tomatoes are primarily cultivated for their fruit, which is consumed fresh or used in various culinary applications.<br><br>2.	Its fruit can be used in a variety of dishes and recipes. It is often used to make chutneys, salsas, jams, and preserves.<br><br>3.	The fruit can be juiced to make refreshing beverages, smoothies, and cocktails. The juice can also be used as a base for sauces or salad dressings",
        FunFact: "Tree tomato (tamarillo) is not related to the traditional tomato at all, despite sharing the word 'tomato' in its name. Tamarillo is a member of the Solanum genus, like the tomato, but it belongs to a different species, Solanum betaceum. The name 'tree tomato' is due to the fruit's somewhat tomato-like appearance and the fact that it grows on a tree-like plant.",
        Image: "images/Tree Tomato.jpg"
    },
    plant33: {
        EnglishName: "Palmgrass",
        NepaliName: "",
        ScientificName: "Setaria palmifolia",
        FamilyName: "Poaceae",
        PhysicalFeatures: "(Herb)Setaria palmifolia is a large, herbaceous, clump-forming perennial grass. It can reach heights of up to 3 meters. The leaves of Setaria palmifolia are large and broad, resembling palm fronds. They are typically dark green in color and can grow to be around 60 cm long. Similarly, the stems of Setaria palmifolia are strong and can grow quite tall, with a tendency to arch gracefully under the weight of the leaves.",
        Importance: "1.	Setaria palmifolia is primarily grown as an ornamental plant for its attractive and tropical appearance. Its large, palm-like leaves and distinctive, fountain-like inflorescences make it a popular choice for landscaping.<br><br>2.	Setaria palmifolia can be employed for erosion control, especially in areas prone to soil erosion along riverbanks and coastal regions.",
        FunFact: "Setaria palmifolia (Palm Grass or Fountain Grass) is not actually a palm but a grass species. Despite its common name and palm-like appearance, it belongs to the family Poaceae, making it a member of the grass family.",
        Image: "images/palm grass.jpg"
    },
    plant34: {
        EnglishName: "Yellow Himalayan Raspberry",
        NepaliName: "Aiselu",
        ScientificName: "Rubus ellipticus",
        FamilyName: "Rosaceae",
        PhysicalFeatures: "(Shrub)Rubus ellipticus has thorny stems and the leaves are elliptical in shape, green and serrated, with a glossy appearance. This plant produces white to pale pink flowers that are typically around 2-3 centimeters in diameter. These flowers have five petals and are usually arranged in clusters. Similarly, the fruits of Rubus ellipticus are yellow to golden in color, and they are somewhat similar in appearance to raspberries.",
        Importance: "1.	The primary use of Rubus ellipticus is its edible fruit. The yellow to golden berries produced by the plant are consumed by local people in the Himalayan region and are used to make jams, jellies, and desserts.<br><br>2.	The growth habit of Rubus ellipticus, with its thorny thickets, can be beneficial in controlling soil erosion in certain areas.",
        FunFact: "A fun fact about Rubus ellipticus is that it's sometimes referred to as the 'Himalayan giant raspberry' due to the relatively large size of its berries compared to other Rubus species.",
        Image: "images/Yellow Himalayan Raspberry.jpg"
    },
    plant35: {
        EnglishName: "Shingle Oak",
        NepaliName: "",
        ScientificName: "Quercus imbricaria",
        FamilyName: "Fagaceae",
        PhysicalFeatures: "(Tree)Shingle oaks are medium to large deciduous trees. They can reach heights of 15 to 24 meters. The leaves are simple and alternate, with a unique shape. They are elliptical, with smooth margins, and have a distinctive glossy green appearance and the bark of mature shingle oaks is light gray.",
        Importance: "1.	Shingle Oak wood is a durable and strong wood that has been used for various purposes, including furniture & carpentry.<br><br>2.	It is also used to make shingles for covering roofs. ",
        FunFact: "This plant gets its common name from the appearance of its bark, which resembles shingles or scales. The scaly ridges on the bark create a unique and visually interesting texture that distinguishes this oak species from others.",
        Image: "images/Shingle Oak.jpg"
    },
    plant36: {
        EnglishName: "Nepal knotweed",
        NepaliName: "",
        ScientificName: "Persicaria nepalensis",
        FamilyName: "Polygonaceae",
        PhysicalFeatures: "(Herb)The leaves of Persicaria nepalensis are lance-shaped and can be green to bluish green in color and often have a distinct dark in the center. The stems of this plant are slender and may exhibit reddish or purplish hues. Similarly, the nodes along the stems can be somewhat swollen. ",
        Importance: "1.	Persicaria nepalensis is grown as an ornamental plant in gardens and landscapes for its aesthetic appeal. Its striking pink to reddish-pink flowers and colorful foliage add visual interest to outdoor spaces.",
        FunFact: "",
        Image: "images/african marigold.jpg"
    },
    plant37: {
        EnglishName: "Pink Knotweed",
        NepaliName: "",
        ScientificName: "Persicaria capitata",
        FamilyName: "Polygonaceae",
        PhysicalFeatures: "(Herb)The leaves of this plant are typically lance-shaped or elliptical and are often green, sometimes with purple spots which can measure 3-10 cm in length. The stems of Persicaria capitata are typically slender and green and slightly reddish in color. Similarly, the flowers are arranged in spike-like clusters and are pink to lavender in color.",
        Importance: "1.	Persicaria capitata is cultivated as an ornamental plant in gardens and landscapes. Its attractive pink to lavender flowers and colorful foliage add visual interest to outdoor spaces",
        FunFact: "A fun fact about Persicaria capitata, also known as pinkhead smartweed, is that it belongs to the Polygonaceae family, which is known for containing a variety of plants with distinctive jointed stems. These jointed stems are often called 'nodes' and can be seen in many members of this family, including smartweeds.",
        Image: "images/Pink Knotweed.jpg"
    },
    plant38: {
        EnglishName: "Common Lantana",
        NepaliName: "Banmara",
        ScientificName: "Lantana camara",
        FamilyName: "Verbenaceae",
        PhysicalFeatures: "(Shrub)Common lantana produces clusters of small, tubular flowers that are arranged in dense, globe-shaped heads. The flowers come in a variety of colors, including shades of red, orange, yellow, and pink. After the flowers fade, common lantana produces small, fleshy, and berry-like fruit. These fruits are typically dark purple to black when mature. Moreover, the leaves of common lantana are simple, opposite, and serrated.",
        Importance: "1.	Common lantana is commonly grown as an ornamental plant in gardens and landscapes. Its bright and colorful flowers, which come in various shades, make it an attractive addition to gardens.<br><br>2.	In some regions, lantana is used for erosion control because of its ability to form dense thickets and stabilize soil.",
        FunFact: "After the flowers fade, this plant leaves small berries which gradually mature over time. Even though these berries look like edible fruits, they are toxic if ingested. So, consumption of its fruits should be avoided.",
        Image: "images/common lantana.jpg"
    },
    plant39: {
        EnglishName: "Crofton Weed",
        NepaliName: "Kali jhar/Kalo Achhame",
        ScientificName: "Ageratina Adenophora",
        FamilyName: "Asteraceae",
        PhysicalFeatures: "(Shrub)Crofton weed can grow as a tall shrub or small tree, reaching heights of up to 4 meters. The stems of Crofton weed are woody and can be either erect or sprawling. They are often green or reddish-brown and may become somewhat woody as the plant matures. Similarly, the plant produces clusters of small, white, or creamy white, tubular flowers. These flowers are somewhat cottony in appearance when they bloom. ",
        Importance: "When animals consume Crofton weed, they may exhibit symptoms such as:<br><br>1.	Affected animals may show unusual and erratic behavior, including agitation and restlessness.<br><br>2.	They become extremely sensitive to sunlight, leading to a condition known as 'photosensitization.'<br><br>3.	Animals may develop skin problems, including sunburn-like lesions, scabbing, and peeling of the skin.",
        FunFact: "",
        Image: "images/crofton weed.jpg"
    },
    plant40: {
        EnglishName: "Billygoat Weed/Chick Weed",
        NepaliName: "Gandhe(Seto)",
        ScientificName: "Ageratum conyzoides",
        FamilyName: "Asteraceae",
        PhysicalFeatures: "(Herb)Ageratum conyzoides is a relatively low-growing plant, typically reaching heights of 20 to 80 centimeters. The leaves of it are opposite, simple, and typically egg-shaped. Similarly, the plant produces small, tubular, and fluffy-looking flowers. The flower heads are composed of numerous tiny individual florets that are typically white in color. Moreover, the stems of it are typically herbaceous, non-woody, and covered in fine hairs.",
        Importance: "1.	Ageratum conyzoides is sometimes cultivated as an ornamental plant. Its attractive lavender-blue or white flowers and bushy growth habit make it suitable for flower beds and borders.",
        FunFact: "Chick weed is not only an edible and nutritious plant but has a history of being used by early European settlers in North America as a food source. Chickweed is rich in vitamins and minerals, particularly vitamin C, and can be added to salads or used as a potherb. Its mild, fresh flavor and tender leaves make it a welcome addition to many dishes.",
        Image: "images/chick weed.jpg"
    },
    plant41: {
        EnglishName: "Alligator weed",
        NepaliName: "Jalijamboo",
        ScientificName: "Alternanthera philoxeroides",
        FamilyName: "Amaranthaceae",
        PhysicalFeatures: "(Herb)The leaves of alligator weed are opposite, lance-shaped, and usually measure 1 to 5 centimeters in length. Similarly, the stems of alligator weed are herbaceous and typically creeping or floating. They can root at the nodes, allowing the plant to spread and form dense mats on the water's surface. Also, Alligator weed has a fibrous root system and can also form roots at nodes along its stems.",
        Importance: "1.	Alligator weed can be utilized in some regions for erosion control. Its dense mats can prevent soil erosion in areas with slow-moving or still water bodies.",
        FunFact: "The plant's dense mats, which can float on the water's surface or cover the ground, are reminiscent of the back of an alligator or crocodile when seen from a distance. The name 'alligator weed' is a reference to this distinctive appearance.",
        Image: "images/Alligator weed.jpg"
    },
    plant42: {
        EnglishName: "Nepalese Alder",
        NepaliName: "Utis",
        ScientificName: "Alnus nepalensis",
        FamilyName: "Betulaceae",
        PhysicalFeatures: "(Tree)Alnus nepalensis can grow to a height of 20 to 30 meters or more, depending on growing conditions. The leaves of it are simple, alternate, and typically serrated along the edges. They are broadly ovate to elliptical in shape, dark green in color, and can measure 5 to 15 centimeters in length. Similarly, the bark of the tree is smooth and grayish when young, but it becomes rougher and darker as the tree matures.",
        Importance: "1.	Nepalese alder is known for its ability to improve soil fertility through a process known as nitrogen fixation. It forms a symbiotic relationship with nitrogen-fixing bacteria in its root nodules, which helps enrich the soil with nitrogen, benefiting neighboring plants.<br><br>2.	The wood of Alnus nepalensis is used for construction of furniture and firewood.",
        FunFact: "It has the unique ability to form a symbiotic relationship with specific nitrogen-fixing bacteria known as actinomycetes. These actinomycetes are not commonly associated with nitrogen fixation in other plants. This special relationship allows the Nepal alder to thrive in nitrogen-poor soils, as it can take atmospheric nitrogen and convert it into a form that can be used by the plant, thereby enriching the soil with this essential nutrient",
        Image: "images/nepalese alder.jpg"
    },
    plant43: {
        EnglishName: "Bamboo",
        NepaliName: "Baas",
        ScientificName: "Bambusa",
        FamilyName: "Poaceae",
        PhysicalFeatures: "(Herb)Bamboo is tall, slender, and hollow stems, which are often referred to as culms. These culms can vary in size from small and slender to large and robust. Bamboo culms have nodes or joints that occur at regular intervals along their length. Leaves, branches, and roots typically emerge from these nodes. Similarly, Bamboo leaves are typically elongated and narrow, with various shapes and sizes depending on the bamboo species. The leaves are often arranged in a symmetrical pattern along the branches.",
        Importance: "1.	Bamboo is widely used as a construction material for housing, bridges, scaffolding, and various other structures. Its high strength, flexibility, and lightweight properties make it an excellent alternative to traditional building materials like wood.<br><br>2.	Bamboo is commonly used to make furniture, such as chairs, tables, and shelves. It's also used for crafting a variety of decorative items and handicrafts.<br><br>3.	Certain bamboo shoots are edible and a common ingredient in various Asian cuisines. They are known for their crunchy texture and ability to absorb flavors from other ingredients.<br><br>4.	Bamboo can be used as a source of biofuel.<br><br>5.	Bamboo fibers are used to make soft and breathable fabrics. Bamboo clothing is comfortable and has natural moisture-wicking and antibacterial properties.",
        FunFact: "Bamboo is the fastest-growing plant on Earth. Some bamboo species are known to grow incredibly quickly, with certain types capable of growing up to 3 feet (or about 91 centimeters) in just 24 hours under the right conditions. This astonishing growth rate is due to the rapid cell division and elongation in the bamboo culms.",
        Image: "images/bamboo.jpg"
    },
    plant44: {
        EnglishName: "Black-jack",
        NepaliName: "Kaalo Kuro",
        ScientificName: "Bidens Pilosa",
        FamilyName: "Asteraceae",
        PhysicalFeatures: "(Herb)Bidens pilosa typically reaches a height of 1 to 2 meters, although it can vary depending on growing conditions. The leaves are opposite, pinnately compound, and have toothed margins. They are usually dark green, and each leaflet has a serrated edge. Similarly, the flowers of Bidens pilosa are small and daisy-like, with yellow or white ray florets and a central disk of darker disc florets.",
        Importance: "1.	In some cultures, the young leaves of Bidens pilosa are consumed as a leafy green vegetable. They can be added to soups, stews, or salads.<br><br>2.	Some communities use the crushed leaves and stems of Bidens pilosa as a natural insect repellent due to their strong odor.",
        FunFact: "Bidens Pilosa has inspired the development of certain types of fasteners and adhesives. The seeds of it are covered in tiny barbs or spines that allow them to easily stick to clothing, animal fur, or any surface they come into contact with. This natural 'hook-and-loop' mechanism has inspired the invention of Velcro, a well-known modern fastening system.",
        Image: "images/blacjack.jpg"
    },
    plant45: {
        EnglishName: "Lemon",
        NepaliName: "Kagati",
        ScientificName: "Citrus x limon",
        FamilyName: "Rutaceae",
        PhysicalFeatures: "(Tree)Lemon trees are relatively small to medium-sized trees, typically reaching heights of 3 to 6 meters. The leaves of the lemon tree are elliptical or ovate in shape, glossy, and dark green in color. They are typically 2 to 4 inches in length and have a fragrant aroma when crushed. Similarly, the lemon tree produces bright yellow, ellipsoidal or ovoid fruit known as lemons which have a sour or tart taste. Moreover, it produces white, fragrant, and waxy flowers with five petals.",
        Importance: "1.	Lemon juice and zest are widely used in cooking to add flavor and acidity to a variety of dishes, including soups, sauces, marinades, and salad dressings.<br><br>2.	Lemons are a good source of vitamin C and provide essential nutrients and antioxidants.<br><br>3.	Lemon essential oil is used in various perfumes, cleaning products, and scented candles.<br><br>4.	The lemon juice and flavoring industry relies on lemon production for various products, including bottled lemon juice, lemon-flavored beverages, etc.",
        FunFact: "Lemon trees can live for a surprisingly long time, with some well-cared-for trees living for over a century. They are also quite hardy and can continue to produce fruit year-round, which means a single lemon tree can provide lemons in various stages of ripeness throughout the year. This characteristic has earned them the nickname 'everbearing lemon tree.'",
        Image: "images/lemon.jpg"
    },
    plant46: {
        EnglishName: "Adlay/Job’s tears",
        NepaliName: " ",
        ScientificName: "Coix lacryma-jobi",
        FamilyName: "Poaceae",
        PhysicalFeatures: "(Herb)The most distinctive feature of Job's tears is its seeds. These seeds are oval or tear-shaped, hard, and pearly-white, resembling polished beads. Similarly, the stems of Adlays are slender, erect, and reed-like, typically reaching heights of 60 to 120 centimeters. Moreover, its leaves are alternate and linear in shape, with a grass-like appearance. They can be up to 30 centimeters long and about 2.5 centimeters wide.",
        Importance: "1.	The hard and bead-like seeds of Job's tears are often used for making jewelry, accessories, and craft projects. The seeds are strung together to create necklaces, bracelets, and other decorative items.<br><br>2.	In some cultures, Job's tears seeds are used as a food source. They can be ground into flour, cooked, and used in a variety of dishes, including porridge, soups, and desserts.",
        FunFact: "Its seeds have been used for thousands of years in traditional Chinese culture for their purported medicinal properties and symbolic significance. In Traditional Chinese Medicine (TCM), these seeds are known as 'Yi Yi Ren' and are believed to have properties that can help with various health conditions, including arthritis and edema.",
        Image: "images/Adlay Job’s tears.jpg"
    },
    plant47: {
        EnglishName: "Ebolo/Thickhead",
        NepaliName: "Anikale-jhar",
        ScientificName: "Crassocephalum crepidioides",
        FamilyName: "Asteraceae",
        PhysicalFeatures: "(Herb)The leaves are one of the most prominent features of Crassocephalum crepidioides. They are thick, fleshy, and can be quite large, with a distinct dark green color. Similarly, the plant has a short, thick stem that emerges from the center of the rosette of leaves. The stem may be reddish or purplish in color. Moreover, it produces small, daisy-like flowers with white or yellow petals. The flowers are often found in clusters or inflorescences.",
        Importance: "1.	The leaves of Crassocephalum crepidioides are a good source of essential nutrients, including vitamins (such as vitamin A and vitamin C) and minerals. They are consumed as a leafy green vegetable in many African and Asian cuisines.<br><br>2.	Crassocephalum crepidioides is sometimes used as fodder for livestock and as animal feed. It can be a valuable resource for supplementing the diets of farm animals.",
        FunFact: "A fun fact about Crassocephalum crepidioides is that it is often referred to by various colloquial names in different regions, reflecting its widespread cultivation and use. In addition to the common names 'Ebolo' and 'Thickhead,' it goes by several other local names, such as 'Cuban spinach' in some parts of the Caribbean and 'Gardinia' in West Africa.",
        Image: "images/EboloThickhead.jpg"
    },
    plant48: {
        EnglishName: "Dotted Smartweed",
        NepaliName: "",
        ScientificName: "Persicaria punctata",
        FamilyName: "Polygonaceae",
        PhysicalFeatures: "(Herb)Smartweed typically has erect or ascending stems that can reach heights between 30 to 120 cm. The leaves are sword shaped and often have a distinct reddish or purplish spot in the center, giving the plant its 'dotted' appearance. The size and shape of the leaves can vary, but they are generally pointed at the tip. Similarly, the flowers are arranged in elongated clusters called spikes. These spikes can be cylindrical or tapering and are often densely packed with tiny flowers. The flowers can vary in color, including shades of pink or white.",
        Importance: "1.	Dotted Smartweed is mainly used for its ornamental purpose.",
        FunFact: "This plant’s name 'smartweed' is derived from the plant's acrid taste. When animals graze on it, they may exhibit signs of discomfort or 'smarten up,' avoiding further consumption due to the pungent taste. This characteristic has led to the common name 'smartweed', reflecting the plant's ability to deter herbivores through its distinctive flavor.",
        Image: "images/Dotted Smartweed.jpg"
    },
    plant49: {
        EnglishName: "Cabbage",
        NepaliName: "Banda gobi",
        ScientificName: "Brassica oleracea var. capitata",
        FamilyName: "Brassicaceae",
        PhysicalFeatures: "(Herb): Cabbage is a biennial or annual leafy vegetable known for its dense, round or oval-shaped heads of leaves. The plant typically reaches a height of about 30 to 40 centimeters (12 to 16 inches) and has a spread of approximately 60 to 90 centimeters (24 to 36 inches). The leaves of the cabbage plant are smooth, with a distinctive waxy coating. They are arranged in overlapping layers, forming a compact head. The outer leaves are usually darker in color, while the inner leaves are lighter and tightly packed.",
        Importance: "1.	: Cabbage is a widely consumed vegetable worldwide. It is a rich source of essential vitamins and minerals, including vitamin C, vitamin K, and potassium. It is also low in calories, making it a healthy addition to various diets.<br><br>2. Cabbage is known for its high nutritional value. It is rich in fiber, which aids in digestion, and contains antioxidants that help combat inflammation and boost the immune system.<br><br>Cabbage is a versatile ingredient in the culinary world. It can be eaten raw in salads, fermented to make sauerkraut, or cooked in various dishes such as soups, stews, stir-fries, and even stuffed cabbage rolls.",
        FunFact: "Cabbage is one of the oldest known vegetables, with records indicating its cultivation dating back thousands of years. It has been a staple in many ancient civilizations and continues to be a prominent vegetable in modern cuisine.",
        Image: "images/cabbage.jpg"
    },
    plant50: {
        EnglishName: "Indian Goosegrass",
        NepaliName: "Kodo Ghaas",
        ScientificName: "Eleusine indica",
        FamilyName: "Poaceae",
        PhysicalFeatures: "(Herb)The height of goosegrass can vary, but it typically grows close to the ground, reaching a height of 10 to 60 centimeters. The stems are flattened, spreading, and can root at the nodes, allowing the plant to spread horizontally. The stems may have a slightly reddish or purplish tint. Similarly, the leaves are linear, smooth, and may have a slightly rough texture. They are arranged alternately along the stems and the leaf blades are often folded.",
        Importance: "1.	Goosegrass, with its low-growing and mat-forming habit, can help control soil erosion in disturbed areas.<br><br>2.	In some regions, goosegrass is grazed by livestock as forage. While it may not be a primary forage choice, animals may consume it when other options are limited.",
        FunFact: "The low-growing habit of goosegrass allows it to escape the blades of a lawnmower, and it can continue to thrive even in well-maintained lawns. This resilience and adaptability contribute to its status as a common and persistent weed in turfgrass areas, sometimes frustrating gardeners and lawn care enthusiasts who find it challenging to control.",
        Image: "images/Indian GooseGrass.jpg"
    },
    plant51: {
        EnglishName: "Elephant Ear Tree",
        NepaliName: "",
        ScientificName: "Ficus auriculata",
        FamilyName: "Moraceae",
        PhysicalFeatures: "(Tree)Ficus auriculata grows as a medium-sized tree, reaching heights of 15 to 20 meters. The leaves of Ficus auriculata are large, glossy, and heart-shaped, resembling elephant ears, which gives the tree its common name. The leaves have prominent veins and can grow up to 15 centimeters in length. Similarly, the figs produced by Ficus auriculata are small and reddish to purple when ripe. They are usually borne in clusters on short stems and have a sweet flavor. Likewise, the bark of the tree is smooth and may be gray or brown in color. As the tree matures, the bark may develop fissures and become rougher.",
        Importance: "1.	Ficus auriculata is often planted for its ornamental value in gardens, parks, and urban areas. The large, glossy leaves and spreading crown make it an attractive shade tree.<br><br>2.	The wood of fig trees is sometimes used in woodcraft, although Ficus auriculata is not a major timber species. It may be utilized for small-scale woodworking or local crafts.",
        FunFact: "The flowers of Ficus auriculata are actually hidden inside the figs. Female fig wasps enter the fig through a tiny opening called the ostiole to lay their eggs. As they do so, they inadvertently pollinate the flowers. The wasps eventually die inside the fig, and the fertilized eggs develop into wasps. The mature wasps then emerge from the fig, carrying pollen with them, and seek out new figs to repeat the process.",
        Image: "images/Elephant Ear Tree.jpg"
    },
    plant52: {
        EnglishName: "Spiked Ginger Lily",
        NepaliName: "Seto Saro",
        ScientificName: "Hedychium spicatum",
        FamilyName: "Zingiberaceae",
        PhysicalFeatures: "(Herb)Hedychium spicatum grows from thick, fleshy rhizomes, which are underground stems. These rhizomes give rise to new shoots and contribute to the plant's spreading growth habit. The plant produces tall, erect stems that can reach heights of 1 to 2 meters or more. The stems are typically unbranched and bear the leaves and flower spikes. Similarly, the leaves of Hedychium spicatum are large, lance-shaped, and arranged in an alternate fashion along the stems. They have prominent veins and can be up to 30 centimeters.",
        Importance: "1.	Hedychium spicatum is cultivated for its attractive and fragrant flowers, making it a popular choice in gardens and landscapes. The tall stems with dense spikes of white or cream-colored flowers add beauty and visual interest.<br><br>2.	The dense growth and spreading habit of the plant contribute to soil stabilization, making it useful in certain landscaping situations, particularly in areas prone to erosion.",
        FunFact: "Hedychium spicatum is sometimes referred to as 'Kapur Kachri.' The name 'Kapur Kachri' is derived from the Hindi words 'Kapur,' meaning camphor, and 'Kachri,' referring to a type of wild cucumber. This name reflects the plant's association with a pleasant fragrance reminiscent of camphor, which adds to its aromatic appeal. The combination of its delightful scent and the unique name 'Kapur Kachri' adds a touch of intriue to this Himalayan native plant.",
        Image: "images/Spiked Ginger Lily.jpg"
    },
    plant53: {
        EnglishName: "Date-plum",
        NepaliName: "",
        ScientificName: "Diospyros lotus",
        FamilyName: "Ebenaceae",
        PhysicalFeatures: "(Tree)Diospyros lotus is a medium-sized tree that can reach heights of 10 to 15 meters. The leaves are typically elliptical or ovate in shape, alternate and have a smooth texture. Similarly, the fruit of Diospyros lotus is round or slightly oval in shape. When ripe, the fruit has a reddish-brown to orange color. The pulp of the fruit is sweet and edible, and it may have a taste reminiscent of dates. ",
        Importance: "1.	The fruits are sweet and have a taste that is a blend of dates and plums. They are consumed fresh or can be dried for preservation<br><br>2. Date-plum fruits can be used in various culinary applications. They can be eaten raw, added to salads, or used in desserts and jams.<br><br>3.	The wood of the date-plum tree is hard and durable. It has been used for crafting furniture, tools, and other wooden items.",
        FunFact: "The date plum is believed to have been one of the fruits traded along the ancient Silk Road, the network of trade routes connecting the East and West. The Silk Road facilitated the exchange of goods, ideas, and cultures between different civilizations. The date plum's journey along the Silk Road highlights its historical significance as a valuable and sought-after commodity in the trade routes that connected Asia, the Middle East, and Europe.",
        Image: "images/dateplum.jpg"
    },
    plant54: {
        EnglishName: "Horseweed",
        NepaliName: "",
        ScientificName: "Erigeron canadensis",
        FamilyName: "Asteraceae",
        PhysicalFeatures: "(Herb)Horseweed can vary in height, ranging from a few inches to over six feet. The stems are typically erect, simple or branched, and covered with fine hairs. The stem may become woody at the base in older plants. Similarly, the small, inconspicuous flowers are arranged in panicles at the tips of the stems. Each flower head has both disk and ray florets. The color of the flowers can range from white to greenish-yellow. Likewise, the leaves are alternate, lance-shaped, and may have toothed or smooth margins. They are generally covered with fine hairs, giving them a slightly grayish-green appearance.",
        Importance: "1.	Due to its ability to establish quickly and produce a dense cover, horseweed can play a role in controlling erosion on disturbed soils.",
        FunFact: "",
        Image: "images/Horseweed.jpg"
    },
    plant55: {
        EnglishName: "Taro",
        NepaliName: "Karkalo",
        ScientificName: "Colocasia esculenta",
        FamilyName: "Araceae",
        PhysicalFeatures: "(Herb)The height of the entire plant, including leaves and stems, can vary, but it generally ranges from about 60 to 120 centimeters. The leaves of Colocasia esculenta are large, heart-shaped, and typically peltate, meaning the petiole (leaf stalk) is attached to the center of the leaf. Similarly, Taro plants grow from an underground storage organ called a corm. The corm is swollen and starchy, serving as the primary organ for nutrient storage and reproduction.",
        Importance: "1.	The starchy corms of taro are a staple food in many tropical and subtropical regions. They are used in a variety of culinary dishes after being cooked. Taro corms can be boiled, steamed, fried, or roasted and are used in soups, stews, curries, and other traditional recipes.<br><br>2.	Taro is a good source of complex carbohydrates and dietary fiber. It contains various vitamins and minerals, including vitamin A, vitamin C, vitamin B6, potassium, and iron.",
        FunFact: "",
        Image: "images/Taro.jpg"
    },
    plant56: {
        EnglishName: "Echeveria",
        NepaliName: "",
        ScientificName: "Echeveria",
        FamilyName: "Crassulaceae",
        PhysicalFeatures: "(Succulent plant)Echeverias typically grow in a rosette shape, where the leaves form a tight circular arrangement. The rosettes can vary in size, depending on the species and variety. The leaves of it are succulent and fleshy, storing water to survive in arid conditions. The leaves often have a waxy or powdery coating, which gives them a unique texture. Its leaves come in various colors, including shades of green, blue, purple, pink, and red. ",
        Importance: "1.	Echeverias are popular choices for ornamental plantings in gardens, landscapes, and containers. Their attractive rosette shapes and vibrant colors add beauty and interest to indoor and outdoor spaces.<br><br>2.	Due to their compact size and visually appealing features, Echeverias are commonly used in container gardens.",
        FunFact: "Some species of Echeveria are known for their ability to change color in response to environmental conditions, particularly sunlight. The intensity and hue of the colors in their leaves can vary based on factors such as light exposure, temperature, and the stress level of the plant. Under optimal growing conditions with plenty of sunlight, Echeverias often display vibrant and vivid colors. However, when exposed to stressors like intense sunlight or cooler temperatures, some Echeverias can undergo changes in coloration.",
        Image: "images/echeveria.jpg"
    },

    plant57: {
        EnglishName: "Balsam",
        NepaliName: "Tiuri",
        ScientificName: "Impatiens balsamina",
        FamilyName: "Balsaminaceae",
        PhysicalFeatures: "(Shrub)Garden balsam plants typically grow to a height of 20 to 75 centimeters. The leaves are simple, serrated (toothed), and arranged alternately along the stem. They are usually lance-shaped and can be 5-10 cm long. The flowers are solitary and can be single or double, depending on the variety. The colors of the flowers vary and can include shades of pink, red, purple, and white. ",
        Importance: "1.	Garden Balsam plants are very popular ornamental plants. The plant's vibrant and colorful flowers, as well as its lush foliage, make it a popular choice for gardens, borders, and floral arrangements.<br><br>2.	Garden balsam is often used in landscaping to add a splash of color and visual interest to outdoor spaces.",
        FunFact: "The plant has seed capsules that, when mature, can explode when touched. This mechanism is sometimes referred to as 'explosive dehiscence.' When the capsules burst open, they release the seeds, which can be scattered several feet away from the parent plant.",
        Image: "images/balsam.jpg"
    },
    plant58: {
        EnglishName: "Cock Flower",
        NepaliName: "Bhale Phool",
        ScientificName: "elosia argentea var. cristata",
        FamilyName: "Amaranthaceae",
        PhysicalFeatures: "(Herb)Depending on the variety, cockscomb plants can range in height from about 30 to 90 centimeters. These plants have sturdy, erect stems that support the large flower heads. The stems are typically not woody, as it is an herbaceous plant. The flower heads of this plant are large, dense, and have a distinctive crested or comb-like appearance, resembling the comb of a rooster. The color of the flower heads can vary and includes shades of red, orange, pink, and sometimes yellow. The leaves of the cockscomb plant are typically simple, lance-shaped, and arranged alternately along the stems.",
        Importance: "1. Its unique and eye-catching flower heads, with their crested appearance, make it a popular choice in gardens, landscapes, and floral arrangements. The plant adds vibrant color and an interesting texture to flower beds, borders, and container gardens.",
        FunFact: "The unique flower heads of this plant have earned it various colorful and imaginative nicknames. In addition to being commonly referred to as 'cockscomb' due to the resemblance of its flowers to a rooster's comb, the plant is sometimes affectionately called 'brain flower' or 'wool flower' because of the brain-like or velvety appearance of its crested blooms.",
        Image: "images/cock flower.jpg"
    },
    plant59: {
        EnglishName: "Globe Amaranth",
        NepaliName: "Makhamali Phool",
        ScientificName: "Gomphrena globose",
        FamilyName: "Amaranthaceae",
        PhysicalFeatures: "(Herb)The flowers of Globe Amaranth are arranged in dense, globe-shaped clusters that can be up to 1 inch in diameter. The individual flowers are tiny and papery, and they come in various colors, including shades of purple, pink, red, and white. The height of these plants can vary, but they generally range from 1 to 2 feet tall. Its leaves are simple, opposite, and lance-shaped. They are typically dark green in color and have a slightly rough texture.",
        Importance: "1.	The unique, globe-shaped flower heads and bright, long-lasting blooms of this plant make it a popular choice in gardens, landscapes, and floral arrangements. It adds vibrant colors and a distinctive texture to flower beds, borders, and container gardens.",
        FunFact: "The colored flower heads of Globe Amaranth are not actually true flowers but rather bracts—the specialized leaves that surround the actual, tiny flowers. The bracts are what give the plant its distinctive appearance and vibrant hues. This characteristic makes globe amaranth a visually interesting plant and contributes to its popularity in gardens and floral arrangements.",
        Image: "images/glove amaranth.jpg"
    },
    plant60: {
        EnglishName: "Long Leaf Mat Rush",
        NepaliName: "",
        ScientificName: "Lomandra longifolia H ",
        FamilyName: "Asparagaceae",
        PhysicalFeatures: "(Herb)Long Leaf Mat Rush, scientifically known as Lomandra longifolia, is a perennial grass-like plant. It features long, strap-shaped leaves that grow in dense clumps. The leaves are typically upright and can reach lengths of up to 1 meter (3 feet). The plant produces inconspicuous flowers on tall spikes that rise above the foliage. The flowers are followed by small, rounded fruits. It has perfumed straw-colored flowers to 5mm on flattened spikes. It has green seed capsules turning dark brown when mature along with linear, long, glossy leaves to one meter, tip of leaf prominently toothed. The leaves are 40 cm to 80 cm long, and generally have a leaf of about 8 mm to 12 mm wide. Leaf bases are broad with yellow, orange or brownish margins and the tips of the leaves are prominently toothed. The inflorescence is usually a panicle of clusters of sessile flowers.",
        Importance: "1.	Its seed are grinded and soaked in water and later the yellow seed heads are used for use in damper.<br><br>2.	The long, flat, fibrous leaves are used for weaving dilly bags, fishing nets, mats, baskets, and other goods.<br><br>3.	The flowers are edible and taste of peas so are used for culinary purposes. ",
        FunFact: "It is known for its resilience and adaptability to different environmental conditions, making it a hardy and versatile plant due to its high level of drought tolerance. It can live up to days in extreme conditions without water.",
        Image: "images/long leaf mat rush.jpg"
    },
    plant61: {
        EnglishName: "Marsh Cress",
        NepaliName: "",
        ScientificName: "Rorippa palustris H",
        FamilyName: "Brassicaceae",
        PhysicalFeatures: "(Herb)Marsh Cress, scientifically known as Rorippa palustris, is a perennial herbaceous plant. It has a clumping growth habit with rosettes of basal leaves. The leaves are typically deeply lobed and can vary in shape. The plant produces small, four-petaled yellow flowers that form clusters at the top of upright stems. After flowering, it produces small seed pods containing numerous seeds. It has naturalized in marshy areas throughout the world. mall, light yellow flowers with four petals are found in terminal clusters. Its fruit have small, globe- to short cylinder-shaped capsules with a slight upward curve. Each capsule contains numerous, tiny, yellowish-brown seeds. Its mainly found in marshes, swamps, wet meadows and stream margins. Its mostly found in the Northern Hemisphere.",
        Importance: "It is edible and has a slightly peppery taste. Some people forage for its young leaves, which can be consumed raw or cooked.<br><br>2.	It is considered a bioindicator species, meaning its presence or absence can provide insights into the health of wetland ecosystems. has naturalized in marshy areas throughout the world.<br><br>3.	It is used as a diuretic, to help with digestion, and to treat skin conditions.<br><br>4.	It is used for medical treatment as efficient medicine for scurvy, which is a vitamin C deficiency.",
        FunFact: "Marsh Cress is known for its ability to tolerate wet and soggy soil conditions. Its adaptability to waterlogged environments makes it well-suited for wetland habitats where other plant species may struggle to survive.",
        Image: "images/marshcress.jpg"
    },
    plant62: {
        EnglishName: "Mulberry Tree",
        NepaliName: "Kimbu",
        ScientificName: "Morus spp. T",
        FamilyName: "Moraceae",
        PhysicalFeatures: "(Tree)Mulberry trees are deciduous trees that belong to the Morus genus. There are several species within the genus, including Morus alba (White Mulberry), Morus nigra (Black Mulberry), and Morus rubra (Red Mulberry). The appearance of mulberry trees can vary depending on the species and cultivar. Generally, they have broad, lobed leaves with a rough texture. The tree's height can range from 10 to 15 meters (33 to 49 feet), and the trunk is often twisted and gnarled. They have simple elliptical leaves that are arranged alternately along the dotted stems. The plants produce clusters of small urn-shaped flowers that range in color from white to pale pink. The fruits are true berries with many small seeds and are a deep indigo to black color when ripe. Usually, the different leaf shapes will be present on the same tree; occasionally, only a single leaf shape will occur on a tree.",
        Importance: "1.	Its trees are primarily cultivated for their delicious and nutritious fruits. They are sweet and juicy, often used for eating fresh, making jams, jellies, pies, and other culinary applications.<br><br>2.	The leaves of the white mulberry tree are the primary food source for silkworms. The leaves are rich in nutrients necessary for silkworm rearing, and their cultivation is essential for the production of silk.<br><br>3.	Mulberry leaves to help improve eyesight, nourish the liver, repel wind, and clear heat. It also aids in treating dizziness, dysentery, supports liver function, maintains youthful skin.",
        FunFact: "Mulberry trees are known to attract silkworms and a variety of birds, including songbirds, that feed on the fruits. The ripe mulberries are also enjoyed by wildlife like squirrels and other small mammals.",
        Image: "images/mulberry.jpg"
    },
    plant63: {
        EnglishName: "Small Skullcap",
        NepaliName: "",
        ScientificName: "Scutellaria parvula",
        FamilyName: "Lamiaceae",
        PhysicalFeatures: "(Herb)Small Skullcap, scientifically known as Scutellaria minor, is a perennial herbaceous plant. It typically grows to a height of about 10-30 centimeters (4-12 inches) and has a spreading habit. The leaves are opposite, lance-shaped, and often toothed at the edges. The flowers are small and tubular, usually blue or purple in color, and arranged in dense spikes or clusters. Its tube-like flowers have two 'lips' and sit in pairs in the leaf axils (where they join the stem). The stems are light green, 4-sided, and slightly to moderately hairy, especially along the angles of the sides. Pairs of opposite leaves occur along the stems. It prefers dry conditions with shallow rocky or sandy soils, although it tolerates clay. The plant also spreads by rhizomes with little nodules—in the fall, each node produces a shoot that overwinters as a rosette.  If sited in sunny areas with no competition from taller plants, it will easily spread to form an attractive mat. Its fruit are dry but does not split open when ripe.",
        Importance: "1.	It is traditional herbal medicine to relieve stress, anxiety, and nervous tension. It is often brewed into herbal teas or taken as a supplement. <nr><br>2.	Herbalists and naturopaths widely use it as antispasmodic, tonic, and sedative while treatment of other medical problems.<br><br>3.	Various part of this plant is dried and are used in the form of tea due to its health and other benefits. ",
        FunFact: "The name 'Skullcap' is derived from the shape of the flowers, which resemble small helmets or caps. This distinctive form has given rise to various common names associated with skull-like features.",
        Image: "images/small skullcap.jpg"
    },
    plant64: {
        EnglishName: "Southern Bracken Fern",
        NepaliName: "",
        ScientificName: "Pteridium aquilinum ",
        FamilyName: "Dennstaedtiaceae",
        PhysicalFeatures: "(Herb)The Southern Bracken Fern, scientifically known as Pteridium aquilinum, is a large fern with a distinctive appearance. It has tall, upright fronds that can reach heights of up to 1-2 meters (3-6.5 feet) or more. The fronds are deeply divided into numerous triangular segments or pinnae, giving them a feathery and lacy appearance. Its spores are contained in structures found on the underside of the leaf called sori. The color of the fronds ranges from bright green to dark green. They are noted for their large, highly divided leaves. It is considered highly invasive, and can survive in acid soils. The plant sends up large, triangular fronds from a wide-creeping underground rootstock, and may form dense thickets. This rootstock may travel a meter or more underground between fronds.",
        Importance: "1.	It has been used in traditional herbal medicine for treating various ailments, such as digestive disorders, skin conditions, and respiratory issues.<br><br>2.	It has been used in traditional ceremonies, rituals, and crafts by indigenous communities. The fern's presence is often associated with particular cultural beliefs, practices, or stories.<br><br>3.	Over centuries, it has been widely as vermifuge, diuretic, astringent and purgative.<br><br>4.	It is also used to reduce swelling and hardness of the spleen, as well as an ointment for flesh wounds.",
        FunFact: ": It has a remarkable ability to regenerate from its underground rhizomes, allowing it to persist and spread rapidly in suitable habitats. Due to this, they are largely found in various parts ",
        Image: "images/southern brackern fern.jpg"
    },
    plant65: {
        EnglishName: "Umbrella Sedge",
        NepaliName: "",
        ScientificName: "Cyperus involucratus ",
        FamilyName: "Cyperaceae",
        PhysicalFeatures: "(Herb)The Umbrella Sedge, scientifically known as Cyperus involucratus, is a perennial plant with distinct umbrella-like clusters of leaves. It has erect stems that can reach a height of 60-90 centimeters (24-35 inches). The leaves are long and narrow, resembling blades, and are arranged in a radiating pattern at the top of the stem. Each leaf cluster forms a distinctive umbrella or parasol shape, giving the plant its common name.",
        Importance: "1. Umbrella Sedge is highly valued as an ornamental plant due to its unique and attractive appearance. The umbrella-like clusters of leaves create an eye-catching display in gardens, water features, or containers. It is often used as a focal point or accent plant in landscapes.<br><br> 2. Umbrella Sedge is well-suited for water gardens, ponds, or wetland areas. It tolerates moist to wet soil conditions and can even grow partially submerged in water. Its presence adds texture and visual interest to aquatic environments and provides habitat for small aquatic organisms.<br><br>3. The dense growth habit and extensive root system of Umbrella Sedge make it useful for erosion control along stream banks, shorelines, or other areas prone to soil erosion. The roots help stabilize the soil, reducing the risk of erosion and promoting ecological balance.<br><br>4. Umbrella Sedge provides habitat and food for various wildlife species. The dense leaf clusters offer shelter and nesting sites for small birds, while the seeds and foliage can be consumed by waterfowl, songbirds, and other animals.",
        FunFact: "The 'umbrellas' of the Umbrella Sedge are not actual leaves but modified bracts surrounding the small flower clusters. These bracts resemble umbrellas or parasols, giving the plant a distinctive and attractive appearance.",
        Image: "images/umbrella sedge.jpg"
    },
    plant66: {
        EnglishName: "White Cut Grass",
        NepaliName: "",
        ScientificName: "Leersia hexandra ",
        FamilyName: "Poaceae",
        PhysicalFeatures: "(Herb) White Cut Grass, scientifically known as Leersia hexandra, is a perennial grass species. It typically grows in clumps and can reach heights of about 1-1.5 meters (3-5 feet). The plant has long, slender leaves that are usually green in color. The inflorescence consists of panicles or clusters of flowers, which can have a whitish or pale appearance, hence the common name 'White Cut Grass.'",
        Importance: "1. White Cut Grass is often used for erosion control purposes. The dense growth and extensive root system help stabilize soil and prevent erosion, especially in areas prone to soil disturbance or along water bodies.<br><br>2. The grass provides habitat and food for various wildlife species. The dense clumps offer cover and nesting sites for small mammals, birds, and insects. The seeds and foliage can serve as a food source for birds and small mammals.<br><br>3. White Cut Grass is well-adapted to wetland environments, such as marshes, swamps, or riparian zones. It tolerates fluctuating water levels and can even grow partially submerged in water. It contributes to the overall ecological balance of wetland ecosystems.<br><br>4. Due to its ability to colonize disturbed areas and its ecological benefits, White Cut Grass is sometimes used in wetland restoration projects or habitat rehabilitation efforts. It helps reestablish native vegetation and enhance the overall biodiversity of the area.",
        FunFact: "White Cut Grass is known for its ability to produce a soft, rustling sound when gently brushed or touched. This characteristic rustling noise adds a sensory element to outdoor spaces and can create a soothing and calming atmosphere.",
        Image: "images/white cut grass.jpg"
    },
    plant67: {
        EnglishName: "Common Hibiscus/Rose of Sharon",
        NepaliName: "",
        ScientificName: "Hibiscus syriacus",
        FamilyName: "Malvaceae",
        PhysicalFeatures: "(Shrub)The Rose of Sharon, scientifically known as Hibiscus syriacus, is a deciduous shrub that is known for its showy, hibiscus-like flowers. It typically reaches a height of 2 to 4 meters (6 to 12 feet) and has a rounded, bushy shape. They are multi-stemmed and vase forming. Soft pink flowers with red centers bloom from June to October. Medium green leaves with multiple lobes are also ornamentally attractive. The leaves are green and usually three-lobed. The flowers of the Rose of Sharon come in various colors, including white, pink, purple, and blue, and they have a distinctive protruding central column. The root system of the rose of Sharon is a taproot system that can grow as deep as 45 cm or 1.5 feet.  They are woody shrubs that persist above ground through winter, with new growth emerging on those same branches in spring. It prefers fertile, medium moisture, well drained soils in full sun to part shade. They can be tolerant of deer, drought, and infertile soils.",
        Importance: "1.	Its flowers are diuretic, ophthalmic and stomachic and is used in the treatment of itch and other skin diseases, dizziness and bloody stools accompanied by much gas.<br><br>2.	Due to its sweet fragrance, it is widely used by different cosmetics brands as a raw material for perfumes, soaps and lotions.<br><br>3.	It is highly used in rituals or ceremonies because of its high significance in different religion like Christianity and Buddhism. <br><br>",
        FunFact: "Despite its common name, the Rose of Sharon is not actually a true rose. It is a member of the hibiscus family and is native to parts of Asia. The name 'Sharon' is believed to refer to a region in the Middle East, possibly where a similar plant was first discovered.",
        Image: "images/hibiscus.jpg"
    },
    plant68: {
        EnglishName: "Silver Bluestem",
        NepaliName: "",
        ScientificName: "Bothriochloa saccharoides",
        FamilyName: "Poaceae",
        PhysicalFeatures: "(Herb)It is a warm-season perennial grass native to North America. The plant grows in tight bunches, forming clumps that can reach a height of 3 to 5 feet (1 to 1.5 meters). Its stems are notably slender, giving the plant an overall delicate appearance. These stems often display a subtle silvery or bluish tint, particularly in certain lighting conditions.The leaves are long and narrow, with a graceful arching pattern. The leaf blades are finely textured and can exhibit a silvery sheen, especially on the undersides. The leaves play a vital role in photosynthesis, capturing sunlight and converting it into energy for the plant's growth. These seed heads are comprised of tiny florets, each containing the potential for future growth. This reproductive feature contributes to the plant's capacity to spread and establish new growth in suitable environments.",
        Importance: "1.	Its stem is founded being used by toothpick making company as a source of raw material.",
        FunFact: "Silver Bluestem is official state grass of Kansas.",
        Image: "images/silver bluestem.jpg"
    },
    plant69: {
        EnglishName: "Spider Lily",
        NepaliName: "",
        ScientificName: "Hymenocallis spp.",
        FamilyName: "Amaryllidaceae ",
        PhysicalFeatures: "(Herb)Spider Lilies, belonging to the genus Hymenocallis, are herbaceous perennial plants known for their striking, spider-like flowers. They typically have long, strap-shaped leaves that arise from a central bulb. The leaves are glossy and dark green, providing an attractive backdrop to the flowers. The inflorescence of the Spider Lily is characterized by multiple long, slender flower stalks, each bearing a cluster of intricate, spider-like white or cream-colored flowers. These flowers have long, narrow petals that extend outwards, resembling spider legs.",
        Importance: "1. Spider Lilies are highly prized as ornamental plants. Their unique and exotic-looking flowers make them popular choices for gardens, borders, and container plantings. They are especially favored in tropical and subtropical regions for their ability to thrive in warm climates.<br><br>2. In some cultures, Spider Lilies hold symbolic meanings. They may be associated with purity, beauty, or even mourning, depending on the cultural context. They are sometimes used in religious ceremonies or festivals.<br><br>3. The fragrant flowers of Spider Lilies are attractive to various pollinators, including bees and butterflies. They play a role in supporting local pollinator populations.<br><br>4. Some species of Hymenocallis have been used in traditional medicine for their potential medicinal properties. However, it's important to note that the use of these plants for medicinal purposes should be approached with caution and under the guidance of a knowledgeable practitioner",
        FunFact: "The name 'Spider Lily' is derived from the unique appearance of the flower, which resembles the legs of a spider. This distinctive feature sets Spider Lilies apart from many other flowering plants.",
        Image: "images/spider lily.jpg"
    },
    plant70: {
        EnglishName: "Maize",
        NepaliName: "Makai",
        ScientificName: "Zea mays",
        FamilyName: "Poaceae",
        PhysicalFeatures: "(Herb)Maize, commonly known as corn, is a tall annual grass that produces large ears of kernels. It typically reaches a height of 2.5 to 3 meters (8 to 10 feet). The stem, known as a stalk, is thick and sturdy, with long, flat, and pointed leaves that extend out from the central stalk. The male flowers (tassels) are located at the top of the plant, while the female flowers (ears) are situated lower down on lateral branches.",
        Importance: "1. Maize is one of the world's most important staple crops. It serves as a significant source of carbohydrates, providing sustenance for billions of people globally.<br><br>2. Apart from being a dietary staple, maize is used in various forms. It can be processed into flour, meal, or used as animal feed. Additionally, maize is a key ingredient in the production of various food products, including corn syrup, cornstarch, and corn oil.<br><br>3. Maize is used in a wide range of industrial applications. It is a source of ethanol, which is used as a biofuel additive. Maize starch is utilized in the manufacturing of paper, textiles, and various food products.<br><br>4. Maize is a crucial component of livestock diets. It provides a high-energy feed option for livestock such as cattle, poultry, and swine.",
        FunFact: "Maize is believed to have originated in the Americas, with its cultivation dating back thousands of years. It played a central role in the diets and cultures of many indigenous peoples, and it continues to be a vital food source worldwide.",
        Image: "images/maize.jpg"
    },
    plant71: {
        EnglishName: "Banana",
        NepaliName: "Kera",
        ScientificName: "Musa spp.",
        FamilyName: "Musaceae",
        PhysicalFeatures: "(Herb)Bananas are large, herbaceous plants characterized by their distinctive, palm-like leaves and thick, succulent stems. They can grow up to 5 to 8 meters (16 to 26 feet) in height, depending on the variety and growing conditions. The leaves are arranged spirally and can reach lengths of up to 2.7 meters (9 feet) and widths of about 60 centimeters (24 inches). The stem, known as a pseudostem, is composed of tightly packed leaf sheaths and gives the appearance of a trunk.",
        Importance: "1.Bananas are a significant staple food for millions of people around the world. They are rich in carbohydrates, providing a quick and sustainable source of energy.<br><br>2. : Bananas are a good source of essential nutrients, including potassium, vitamin C, vitamin B6, and dietary fiber. They are low in fat and cholesterol-free.<br><br>3. In many cultures, bananas hold cultural and ritual significance. They are used in various ceremonies and celebrations.<br><br>4. Bananas are a major cash crop in many tropical countries, providing livelihoods for millions of farmers and contributing significantly to the economies of these regions.",
        FunFact: "Bananas are technically berries, botanically classified as 'false berries.' They develop from a single ovary without a stone, which is one of the criteria for a botanical berry.",
        Image: "images/banana.jpg"
    },
    plant72: {
        EnglishName: "Orchid tree",
        NepaliName: "Koiralo",
        ScientificName: "Bauhinia variegate T",
        FamilyName: "Fabaceae",
        PhysicalFeatures: "(Tree) Bauhinia variegata, commonly known as the Orchid tree or Purple orchid tree, is a medium-sized (10-12 m) deciduous tree. It features a spreading canopy with wide, heart-shaped leaves that are deeply lobed. The leaves are typically bright green and provide an attractive backdrop to the tree's beautiful flowers. The orchid tree produces large, showy flowers in shades of pink, purple, or white, with five petals arranged in a butterfly-like shape. ",
        Importance: "1.	The large and attractive flowers of Bauhinia variegata attract various pollinators. These pollinators play a crucial role in the ecosystem by facilitating the transfer of pollen and supporting plant reproduction.<br><br>2.	In traditional medicine systems, different parts of the Orchid tree, such as the bark, leaves, and flowers, are used for their medicinal properties. They are believed to have anti-inflammatory, antimicrobial, and antioxidant effects.<br><br>3.	In certain regions, the young leaves, flowers, and pods of the Orchid tree are utilized as a food source. They can be consumed raw or cooked, and the flowers are sometimes used in culinary preparations.",
        FunFact: "White Cut Grass is known for its ability to produce a soft, rustling sound when gently brushed or touched. This characteristic rustling noise adds a sensory element to outdoor spaces and can create a soothing and calming atmosphere.",
        Image: "images/koiralo.jpg"
    },
    plant73: {
        EnglishName: "Ponytail Palm/Elephants Foot Tree",
        NepaliName: "Ghantyali",
        ScientificName: "Beaucarnea recurvate S",
        FamilyName: "Asparagaceae",
        PhysicalFeatures: "(Tree)Beaucarnea recurvata has a distinctive physical appearance (180-240 cm) . It features a thick, swollen trunk at the base, resembling an elephant's foot, which tapers into a slender stem that supports a cluster of long, arching leaves at the top. The leaves are long and narrow, resembling a ponytail, hence the common name 'Ponytail palm.' The trunk is typically brown or gray and has a rough, textured surface. The overall appearance of Beaucarnea recurvata gives it a unique and visually appealing look.",
        Importance: "1.	Beaucarnea recurvata is highly valued as an ornamental plant for its unique and attractive appearance. Its swollen base, arching leaves, and overall form make it a popular choice for indoor and outdoor landscaping, gardens, and botanical displays.<br><br>2.	This plant is well-adapted to arid conditions and can tolerate periods of drought. Its ability to store water in its swollen base allows it to survive in regions with limited water availability, making it suitable for xeriscaping and water-wise gardening.<br><br>3. It provides habitat and food for various small insects, birds, and other wildlife. Its presence in ecosystems contributes to biodiversity and ecological balance.",
        FunFact: "In some cultures, it is associated with good luck, prosperity, and longevity in traditional beliefs, and is sometimes used as a decorative element in rituals or ceremonies.",
        Image: "images/ponytailpalm.webp"
    },
    plant74: {
        EnglishName: "Indian Mustard",
        NepaliName: "Tori",
        ScientificName: "Brassica juncea H",
        FamilyName: "Lythraceae",
        PhysicalFeatures: "(Herb)Cuphea hyssopifolia, commonly known as Mexican Heather, is a small, evergreen shrub that grows up to 1 to 2 feet (30 to 60 cm) in height. The lance-shaped leaves are dark green and arranged oppositely along the stems. The real attraction of this plant lies in its profusion of small, tubular flowers that cluster at the branch tips. These flowers come in shades of purple, lavender, pink, or white.",
        Importance: "1.	Mexican Heather is primarily cultivated as an ornamental plant. Its compact size, attractive foliage, and the profusion of colorful flowers make it a popular choice for gardens, borders, containers, and hanging baskets.<br><br>2.	The dense growth habit and spreading nature of Mexican Heather make it useful for controlling soil erosion on slopes, embankments, or areas prone to erosion. Its root system helps stabilize the soil and prevent erosion caused by rainfall or wind.<br><br>3.	The tubular flowers of Mexican Heather are attractive to pollinators, particularly bees and butterflies. Planting Mexican Heather in gardens contributes to the overall health and biodiversity of the ecosystem.",
        FunFact: "Despite its common name, Mexican Heather is not related to the true heather plants. Instead, Mexican Heather belongs to the genus Cuphea and is part of the Lythraceae family. So, the name 'Mexican Heather' can be a bit misleading when considering its botanical classification.",
        Image: "images/tori.jpg"
    },
    plant75: {
        EnglishName: "Mexican Heather",
        NepaliName: "Cuphea",
        ScientificName: "Cuphea hyssopifolia Ss",
        FamilyName: "Poaceae",
        PhysicalFeatures: "(Herb)Cynodon dactylon is a perennial grass species with a prostrate growth habit. It forms a dense, spreading mat of fine-textured, narrow leaves that are typically green. The leaves are alternate, smooth, and have a prominent midrib. The grass produces numerous, slender, and wiry stems that can grow up to 30-60 centimeters long. It has a deep root system and it also produces small, inconspicuous spikelets arranged in clusters along the stems. ",
        Importance: "1.	It is commonly used for lawns, golf courses, sports fields, and parks due to its ability to form a dense, attractive, and durable turf. It can withstand heavy foot traffic and recover quickly from damage.<br><br>2.	It is used as forage for grazing animals, such as cattle and horses. It provides a nutritious and palatable feed option, especially in warm climates. It is also used for hay production.<br><br>3.	The extensive root system of this grass helps stabilize soil and prevent erosion. It is often planted for erosion control in areas prone to soil loss.<br><br>4.	In Hinduism, Bermuda grass is believed to be associated with Lord Shiva, one of the principal deities. It is considered to be a symbol of fertility, regeneration, and spirituality.",
        FunFact: "White Cut Grass is known for its ability to produce a soft, rustling sound when gently brushed or touched. This characteristic rustling noise adds a sensory element to outdoor spaces and can create a soothing and calming atmosphere.",
        Image: "images/mexican heateher.jpg"
    },
    plant76: {
        EnglishName: "Bermuda grass",
        NepaliName: "Dubo",
        ScientificName: "cynodon dactylon H",
        FamilyName: "Poaceae",
        PhysicalFeatures: "(Herb)Cynodon dactylon is a perennial grass species with a prostrate growth habit. It forms a dense, spreading mat of fine-textured, narrow leaves that are typically green. The leaves are alternate, smooth, and have a prominent midrib. The grass produces numerous, slender, and wiry stems that can grow up to 30-60 centimeters long. It has a deep root system and it also produces small, inconspicuous spikelets arranged in clusters along the stems. ",
        Importance: "1.	It is commonly used for lawns, golf courses, sports fields, and parks due to its ability to form a dense, attractive, and durable turf. It can withstand heavy foot traffic and recover quickly from damage.<br><br>2.	It is used as forage for grazing animals, such as cattle and horses. It provides a nutritious and palatable feed option, especially in warm climates. It is also used for hay production.<br><br>3.	The extensive root system of this grass helps stabilize soil and prevent erosion. It is often planted for erosion control in areas prone to soil loss.<br><br>4.	In Hinduism, Bermuda grass is believed to be associated with Lord Shiva, one of the principal deities. It is considered to be a symbol of fertility, regeneration, and spirituality.",
        FunFact: "Despite its name, Bermuda grass is not actually native to Bermuda. It is believed to have originated in Africa in the Savannah region. The grass was introduced to Bermuda by a British ship in the 17th century, and it quickly spread and became naturalized on the island, even though Bermuda grass is widely associated with Bermuda, it is not originally from there!",
        Image: "images/bermuda grass.jpg"
    },
    plant77: {
        EnglishName: "China Pink",
        NepaliName: "Putali phool",
        ScientificName: "Dianthus chinensis H",
        FamilyName: "Caryophyllaceae",
        PhysicalFeatures: "(Herb)Dianthus chinensisis a herbaceous perennial. It typically reaches a height of 6 to 12 inches (15 to 30 cm) and forms a clump of narrow, lance-shaped leaves. The foliage is usually dark green and densely arranged along the stems. The flowers can be single or double, and they come in a wide range of shades, including pink, red, white, and bicolor combinations. ",
        Importance: "1.	It is primarily cultivated as an ornamental plant for its beautiful and showy flowers. It is commonly used in gardens, flower beds, borders, and containers to add vibrant colors and a charming aesthetic appeal.<br><br>2.	Its flowers are known to attract bees, butterflies, and other pollinators. Planting it in gardens can help support and enhance local pollinator populations, contributing to the pollination of other plants in the area.<br><br>3.	The long-lasting blooms of China Pink make it a popular choice for cut flower arrangements. The flowers can be used in bouquets, floral decorations, and flower crafts due to their attractive appearance and pleasant fragrance.<br><br>4.	This plant is used in Chinese herbal medicine as a bitter tonic to stimulate the digestive and urinary systems and bowels to treat cystitis, urinary stones, and constipation. It is also used externally for skin inflammations and swellings. The plants are harvested before the flowers bloom and then dried.",
        FunFact: "China Pink is known for its spicy and clove-like fragrance. The delightful scent of the flowers adds an extra sensory experience to gardens and makes them a favorite among gardeners and flower enthusiasts. So, not only are the vibrant colors of China Pink appealing, but their fragrance can also be a pleasant surprise!",
        Image: "images/china pink.jpg"
    },
    plant78: {
        EnglishName: "Woolly Fingergrass",
        NepaliName: "",
        ScientificName: "Dichanthium annulatum H",
        FamilyName: "Poaceae",
        PhysicalFeatures: "(Herb)Woolly Fingergrass is a perennial grass species with a distinct physical appearance. It typically grows in dense clumps and can reach a height of around 20 to 60 centimeters. The grass blades are narrow and linear, with a slightly rough texture. One notable feature of this plant is its characteristic woolly or hairy inflorescence, which gives the grass a unique appearance. The inflorescence is covered in fine hairs, giving it a fuzzy or woolly texture. It can range in color from green to purplish-brown. ",
        Importance: "1.	Woolly Fingergrass is a valuable forage grass for grazing livestock. It provides nutritious and palatable feed, particularly in arid and semi-arid regions, where other forage options may be limited.<br><br>2.	The grass plays a role in habitat restoration and rehabilitation projects. Its ability to establish quickly and tolerate harsh environmental conditions makes it useful for restoring degraded areas and improving biodiversity.<br><br>3.	Like other grasses, this plant contributes to soil improvement by enhancing soil structure, increasing organic matter content, and promoting nutrient cycling. Its extensive root system helps in preventing soil erosion and improving soil fertility.",
        FunFact: " During periods of extreme drought, this grass can go into a state of dormancy, where it appears dead and dry. However, once favorable conditions return, such as rainfall, the grass can quickly revive and resume growth, showing remarkable resilience. This ability to withstand harsh conditions and bounce back after drought periods is a fascinating adaptation of Woolly Fingergrass.",
        Image: "images/wooly fingergrass.jpg"
    },
    plant79: {
        EnglishName: "Panic Veldt Grass",
        NepaliName: "",
        ScientificName: "Ehrharta erecta H",
        FamilyName: "Poaceae",
        PhysicalFeatures: "(Herb)Panic Veldtgrass is a perennial grass species reaching a height of about 1 to 1.5 meters. The grass has slender, erect stems that are slightly hairy and can vary in color from green to reddish-brown. The leaves are linear and narrow, with pointed tips and rough surfaces. It produces dense, cylindrical inflorescences with silky hairs that give the inflorescence a feathery appearance. The grass has a fibrous root system that helps anchor it in the soil. ",
        Importance: "1.	Panic Veldtgrass is often utilized for erosion control purposes due to its ability to form dense, spreading mats of vegetation. Its extensive root system helps bind the soil preventing erosion.<br><br<2.	Due to its ability to establish quickly and tolerate challenging conditions, it is sometimes used for revegetation efforts in disturbed areas, such as mining sites or construction sites. It can help initiate the recovery of vegetation in these landscapes.",
        FunFact: "During a fire, this grass can rapidly resprout from its underground rhizomes after being burned above ground. This ability allows Panic Veldtgrass to quickly recover and continue growing, even in the face of fire disturbance. It demonstrates remarkable adaptability and resilience in fire-prone environments.",
        Image: "images/panic veldt grass.jpg"
    },
    plant80: {
        EnglishName: "Wintercreeper",
        NepaliName: "",
        ScientificName: "Euonymus fortune S",
        FamilyName: "Celastraceae",
        PhysicalFeatures: "(Shrub)Wintercreeper is an evergreen vine or low-growing shrub. It has a dense and spreading growth habit, with long trailing stems that can reach up to 2 meters in length. The leaves are opposite, leathery, and glossy, with a distinctive oval or elliptical shape. They are dark green in color, but some may have variegated foliage with white or yellow markings. The stems of this plant are woody and often develop a reddish-brown color. Inconspicuous small greenish flowers may appear in late spring to early summer, followed by small, round fruits that turn from green to reddish-pink when mature. ",
        Importance: "1.	Wintercreeper is widely cultivated as an ornamental plant in gardens, landscapes, and urban areas. Its dense growth habit, glossy foliage, and variegated leaf patterns make it an attractive choice for ground cover, hedges, and decorative borders.<br><br>2.	Some parts of this plant, such as the fruits and leaves, have been traditionally used in herbal medicine for various purposes. However, it is important to note that parts of the plant may be toxic if ingested, so caution should be exercised.<br><br>3.	Wintercreeper provides shelter and cover for small wildlife, such as birds and small mammals. The dense foliage and trailing stems offer protection from predators and serve as nesting sites for birds.",
        FunFact: "The colorful foliage of Wintercreeper can change depending on environmental conditions. In cooler climates or during the winter season, the leaves may take on a deep reddish-purple color. However, in warmer climates or during the summer months, the leaves can revert to a more greenish hue. This color-changing ability of Wintercreeper adds an element of visual interest and variation to the plant throughout the year, making it a delightful addition to gardens and landscapes.",
        Image: "images/wintercreeper.webp"
    },
    plant81: {
        EnglishName: "African bush daisy",
        NepaliName: "Daisy",
        ScientificName: "Euryops chrysanthemoides S",
        FamilyName: "Asteraceae",
        PhysicalFeatures: "(Shrub) African Bush Daisy is a perennial that typically grows to a height of about 1 to 2 meters. The plant has woody stems that are covered with grayish-green, lance-shaped leaves. The leaves are alternate and have serrated margins. The flowers of this plant are the most striking feature, with bright yellow or golden petals arranged in a daisy-like formation. The flowers have a prominent central disk composed of numerous small, yellow florets.",
        Importance: "1.	The bright and showy yellow flowers of African Bush Daisy make it a popular choice as an ornamental plant in gardens and landscapes. It adds vibrant color and visual appeal to flower beds.<br><br>2.	In some traditional medicinal practices, certain parts of this plant are used for their potential therapeutic properties. Extracts from the plant are believed to have anti-inflammatory, antibacterial, and antifungal properties.<br><br>3.	The long-lasting flowers of African Bush Daisy make it suitable for cut flower arrangements. They can be used in bouquets or floral displays, adding a cheerful touch to indoor spaces.<br><br>4.	The flowers of African Bush Daisy attract pollinators. By providing a nectar source, the plant contributes to pollination.",
        FunFact: "The flowers of African Bush Daisies have an interesting behavior known as 'heliotropism.' During the day, the flowers of this plant track the movement of the sun across the sky, facing towards the sun to maximize exposure to sunlight!",
        Image: "images/african bush daisy.jpg"
    },
    plant82: {
        EnglishName: "Crown Daisy/Garland Chrysanthemum ",
        NepaliName: "Gulmehendi",
        ScientificName: "Glebionis coronaria S",
        FamilyName: "Asteraceae",
        PhysicalFeatures: "(Herb) Garland Chrysanthemum is an herbaceous annual or biennial plant. It typically grows to a height of about 30-60 centimeters. The leaves of this plant are deeply lobed, forming a rosette at the base of the plant. The lobes are serrated or toothed, giving the leaves a distinct and decorative appearance. The plant produces numerous flower heads on long, branching stems. Each flower head consists of a bright yellow disc floret surrounded by several layers of white or yellowish petals which may have a fringed or jagged edge.",
        Importance: "1.	The leaves and flowers of this plant are edible and commonly used in various culinary preparations. The leaves have a slightly bitter taste and the flowers can be added to dishes for both flavor and visual appeal.<br><br>2.	With its vibrant yellow and white flowers, this plant is often cultivated as an ornamental plant in gardens and landscapes. Its attractive appearance and ability to withstand different growing conditions make it a popular choice in gardens and bouquets.<br><br>3.	The flowers of this plant also support pollination. Thus, it is important from an ecological point of view.",
        FunFact: "In Japan, the flowers of this plant are associated with autumn and are often used as a decorative element during the annual Chrysanthemum Festival, known as 'Kiku no Sekku.' The festival celebrates the beauty and symbolism of chrysanthemums, and various floral arrangements featuring Garland Chrysanthemum are displayed to honor the season. ",
        Image: "images/crown daisy.jpg"
    },
    plant83: {
        EnglishName: "Hedge bamboo",
        NepaliName: "Ban Sallu ",
        ScientificName: "Bambusa multiplex H",
        FamilyName: "Poaceae",
        PhysicalFeatures: "(Herb)Hedge bamboo is a bamboo species that typically grows in dense clusters, forming a dense, bushy appearance. The stems, of hedge bamboo are slender, erect, and can reach a height of around 6 to 15 feet (1.8 to 4.5 meters). They are usually green, turning to yellowish or brownish with age. They are smooth and have nodes along their length, giving them a segmented appearance. The leaves of hedge bamboo are long and narrow, typically ranging from 4 to 10 inches (10 to 25 centimeters) in length. The foliage is generally dense, providing a lush and green appearance",
        Importance: "1.	The dense growth habit and tall height of hedge bamboo make it an excellent choice for creating privacy hedges or screens. It provides an effective barrier, blocking unwanted views and reducing noise.<br><br>2.	The tall and dense stem of hedge bamboo acts as a natural windbreak, providing protection against strong winds. Planting hedge bamboo strategically can help reduce wind speed and protect more vulnerable plants or structures.<br><br>3.	Hedge bamboo can provide habitat and food sources for various wildlife, such as birds, insects, and small mammals. The dense foliage offers nesting sites and shelter, while the seeds and plant parts can serve as a food source.",
        FunFact: "Hedge bamboo is known for its rapid growth rate. Some bamboo species, including hedge bamboo, can grow at a rate of up to 3 feet (about 1 meter) per day under favorable conditions. This remarkable growth rate makes bamboo one of the fastest-growing plants on Earth. ",
        Image: "images/hedge bamboo.webp"
    },
    plant84: {
        EnglishName: "Dwarf Cape Lily",
        NepaliName: "Pahelo phul",
        ScientificName: "Hypoxis decumbens H",
        FamilyName: "Hypoxidaceae",
        PhysicalFeatures: "(Herb)Yellow Star Grass is a small herbaceous plant that typically grows to a height of 6-12 inches (15-30 centimeters) and has a spreading growth habit. The plant forms a clump of slender, grass-like leaves that are bright green in color. The leaves are narrow, and linear, and typically reach a length of 4-8 inches (10-20 centimeters). From the center of the leaf clump, slender stalks emerge, each bearing a single bright yellow star-shaped flower. The flowers have five or six petals and are approximately 1 inch (2.5 centimeters) in diameter. ",
        Importance: "1.	This plant is primarily grown as an ornamental plant due to its attractive yellow flowers and grass-like foliage. It is commonly cultivated to add beauty and visual interest.<br><br>2.	The spreading growth habit of this plant makes it suitable for use as a groundcover. It can effectively fill in gaps or cover bare areas in the landscape, providing a carpet-like effect.<br><br>3.	The dense growth and spreading nature of this plant make it useful for erosion control banks. The plant's root system helps stabilize the soil.",
        FunFact: "",
        Image: "images/dwarf cape lily.webp"
    },
    plant85: {
        EnglishName: "Bloodleaf",
        NepaliName: "Rakta pat ",
        ScientificName: "Iresine herbstii H",
        FamilyName: "Amaranthaceae",
        PhysicalFeatures: "(Herb)Bloodleaf, is a striking and colorful plant which typically grows as a compact, herbaceous perennial reaching a height of around 12-18 inches (30-45 centimeters). The leaves of this plant are ovate and they can vary in color depending on the variety. There are cultivars with variegated or marbled patterns of red, pink, purple, and green. The leaves have a glossy texture and are often slightly wavy or ruffled along the edges",
        Importance: "1.	The most important benefit of this plant is its aesthetic appeal. It is a stunning addition to any garden. It can also be used as a decorative indoor plant.<br><br>2.	In some cultures, certain parts of this plant are used for culinary purposes. The young leaves are sometimes consumed in salads, stir-fries, or used as a garnish. However, it's important to note that the plant may have variations in taste and edibility depending on the variety.<br><br>3.	The vibrant foliage of Bloodleaf can be used in floral arrangements, adding a touch of color and texture to bouquets or floral displays.",
        FunFact: "The vibrant color of the leaves in Bloodleaf plants is not just for show. The red or purple pigmentation actually serves a purpose. Intense coloration is believed to be a form of protection against excessive sunlight and UV radiation. The pigments in the leaves act as a natural sunscreen, helping to shield the plant's sensitive tissues from potential damage caused by intense sunlight. So, while the striking color of Bloodleaf adds visual appeal, it also serves a functional role in the plant's survival and well-being.",
        Image: "images/bloodleaf.webp"
    },
    plant86: {
        EnglishName: "Asian Sword Fern",
        NepaliName: "Khukuri Fern",
        ScientificName: "Pteridium Aquilinum H",
        FamilyName: "Nephrolepidaceae",
        PhysicalFeatures: "The Asian Sword Fern is a species of fern that features graceful, arching fronds. It is a species of fern native to Asia and introduced elsewhere. The fronds are typically long and narrow, resembling a sword or a khukuri (a traditional Nepali curved knife), hence its common name. The fronds emerge from a central rhizome and can reach lengths of up to 1 meter. These ferns tend to hail from tropical areas of the world and love a shady, humid spot much like they would in a rainforest. They can be grown outdoors in warmer climates, in a greenhouse, or indoors in cooler places. They have a self-supporting growth form. ",
        Importance: "1.	In some practices, extracts from the Asian Sword Fern are believed to possess medicinal properties. They have been used in various folk remedies for ailments such as respiratory issues, skin conditions, and digestive problems.<br><br>2.	It has held traditional significance among native tribes of the Pacific Coast, as its leaves were once used to line pit ovens and berry-drying racks<br><br>3.	Infusions of the stems, or poultices of chewed leaves were used to treat skin sores and boils, a decoction of rhizomes could be used as a wash for dandruff.",
        FunFact: "Sword Fern is known as “Pala-Pala Plant” in some Vancouver Island and Puget Sound languages because it was used in a children’s game. On a single breath, kids would pull as many leaflets off the fronds as they could, saying “pala” with each one.",
        Image: "images/asian sword fern.jpg"
    },
    plant87: {
        EnglishName: "Jacaranda",
        NepaliName: "Jyakaranda/Sirish ko Ful",
        ScientificName: "Jacaranda mimosifolia T",
        FamilyName: "Bignoniaceae",
        PhysicalFeatures: "(Tree)Jacaranda is a stunning tree known for its vibrant and eye-catching appearance. It typically grows to a height of 40 to 50 feet (12 to 15 meters) with a spreading canopy that can extend up to 30 feet (9 meters) wide. The tree has fern-like leaves composed of multiple small leaflets that are arranged in an opposite pattern. The leaves are a luscious green color while the flowers are trumpet-shaped, lavender-blue, or purple that cover the tree when in bloom. ",
        Importance: "1.	Jacaranda is highly valued for its ornamental beauty since the tree's vibrant lavender-blue or purple flowers create a stunning display when in full bloom.<br><br>2.	Due to its spreading canopy and relatively large size, Jacaranda provides excellent shade, making it a popular choice for planting in parks, gardens, and along streets.<br><br>3.	The nectar-rich flowers of Jacaranda are an important source of food for beneficial pollinators such as honeybees and butterflies.",
        FunFact: "In some regions, the arrival of spring is signaled by the blooming of Jacaranda flowers. This unique phenomenon has given rise to Jacaranda festivals and traditions in these regions, where locals and visitors gather to admire the breathtaking display of color and embrace the arrival of spring.",
        Image: "images/jacaranda.jpg"
    },
    plant88: {
        EnglishName: "Lettuce",
        NepaliName: "Rayo",
        ScientificName: "lactuca sativa H",
        FamilyName: "Asteraceae",
        PhysicalFeatures: "(Herb)Lettuce is a leafy vegetable that has a rosette-like growth habit, with a cluster of succulent leaves that arise from a central stem. The leaves vary in shape and color, depending on the lettuce variety, but they are usually broad and smooth-edged. Lettuce leaves can range in color from vibrant green to reddish-purple or even a mix of different shades. The texture of the leaves can be smooth or slightly wrinkled, and they have a mild, fresh flavor. ",
        Importance: "1.	Lettuce is primarily used as a leafy green vegetable in various culinary preparations since its crisp texture makes it an ingredient that can be incorporated into a wide range of dishes.<br><br>2.	Lettuce is low in calories and rich in essential nutrients, including vitamins A, C, and K, as well as folate and fiber. It is also a good source of antioxidants and provides hydration.<br><br>3.	Lettuce contains dietary fiber, which promotes healthy digestion and aids in maintaining regular bowel movements. Fiber can also help in managing weight and maintaining overall gut health.<br><br>4.	Lettuce is commercially grown on a large scale and is an important crop in the agriculture and horticulture industries. It is traded globally and has economic importance.",
        FunFact: "Lettuce is believed to have originated in ancient Egypt, where it was cultivated for its leaves. It was highly valued by the Egyptians and was considered a symbol of fertility and regeneration. In fact, lettuce seeds were even buried with pharaohs to accompany them in the afterlife. Today, lettuce remains a widely enjoyed and versatile vegetable, continuing to delight people with its refreshing taste and crisp texture.",
        Image: "images/lettuce.jpg"
    },
    plant89: {
        EnglishName: "Morning glory",
        NepaliName: "Kale tare",
        ScientificName: "Ipomoea purpurea H",
        FamilyName: "Convolvulaceae",
        PhysicalFeatures: "(Herb)Morning Glory is a climbing vine that has heart-shaped, green, and glossy leaves. The stems are slender and can grow up to several meters in length. Morning Glory produces trumpet-shaped flowers that come in a variety of colors, including shades of purple, pink, blue, and white. The flowers usually have a white or yellow throat",
        Importance: "1.	Lettuce is primarily used as a leafy green vegetable in various culinary preparations since its crisp texture makes it an ingredient that can be incorporated into a wide range of dishes.<br><br>2.	Lettuce is low in calories and rich in essential nutrients, including vitamins A, C, and K, as well as folate and fiber. It is also a good source of antioxidants and provides hydration.<br><br>3.	Lettuce contains dietary fiber, which promotes healthy digestion and aids in maintaining regular bowel movements. Fiber can also help in managing weight and maintaining overall gut health.<br><br>4.	Lettuce is commercially grown on a large scale and is an important crop in the agriculture and horticulture industries. It is traded globally and has economic importance.",
        FunFact: "Lettuce is believed to have originated in ancient Egypt, where it was cultivated for its leaves. It was highly valued by the Egyptians and was considered a symbol of fertility and regeneration. In fact, lettuce seeds were even buried with pharaohs to accompany them in the afterlife. Today, lettuce remains a widely enjoyed and versatile vegetable, continuing to delight people with its refreshing taste and crisp texture.",
        Image: "images/morning glory.jpg"
    },
    plant90: {
        EnglishName: "Nasturtium",
        NepaliName: "Jhillipuchhare",
        ScientificName: "Tropaeolum majus H",
        FamilyName: "Tropaeolaceae",
        PhysicalFeatures: "(Herb)Nasturtium is a visually striking flowering plant with a sprawling growth habit. It features trailing or climbing stems that can reach up to 2 meters in height. The leaves are rounded or shield-shaped, showcasing prominent veins and varying in size. The flowers are a highlight of Nasturtium, with their funnel-shaped form and vivid colors ranging from yellow and orange to red. The circular leaves, resembling lily pads, add an attractive touch to the plant. Nasturtium also produces rounded or elongated fruit capsules containing multiple seeds. ",
        Importance: "1.	Nasturtium has the ability to fix nitrogen in the soil. It forms a symbiotic relationship with certain soil bacteria that convert atmospheric nitrogen into a form that can be absorbed by plants.<br><br>2.	Both the flowers and leaves of Nasturtium are edible and have a distinct peppery flavor. They are often used in culinary preparations as a colorful and flavorful addition to various dishes.<br><br>3.	Nasturtium is known for its ability to attract beneficial insects, such as bees and butterflies, to the garden. Moreover, it can also serve as a trap crop, diverting pests to itself and protecting more valuable crops.<br><br>4.	This plant is also valuable from an ornamental point of view as its beautiful flowers are a wonderful decoration anywhere, indoor or outdoor.",
        FunFact: "Nasturtium plants also have a unique defensive mechanism. When they sense herbivorous insects feeding on their leaves, they can release a pungent scent that acts as a deterrent. This natural defense mechanism helps protect the plant from being eaten by insects and promotes its survival. ",
        Image: "images/nasturtium.jpg"
    },
    plant91: {
        EnglishName: "Garlic",
        NepaliName: "Lahsun",
        ScientificName: "allium sativum H",
        FamilyName: "Amaryllidaceae",
        PhysicalFeatures: "Garlic is a bulbous perennial plant that grows to a height of about 30 to 60 centimeters. The plant features long, narrow, and flat leaves that emerge from a bulbous underground structure. The bulb itself is composed of several smaller cloves encased in a papery skin. When the plant flowers, it produces tall, slender stalks topped with small white or pinkish flowers. The distinctive odor of garlic is also notable, arising from its pungent sulfur compounds. ",
        Importance: "1.	Garlic is a staple ingredient in various cuisines worldwide. It adds a distinct flavor and aroma to dishes. It can be used to enhance the taste of a wide variety of savory dishes.<br><br>2.	Garlic has been recognized for its potential health benefits and medicinal properties. Garlic is also known to support cardiovascular health by helping to regulate blood pressure, lower cholesterol levels, and improve circulation.<br><br>3.	Garlic is known for its immune-boosting properties. Consuming garlic regularly may help in reducing the severity and duration of common illnesses such as colds and flu.<br><br>4.	Garlic is known for its natural pesticidal properties. It can be used as an organic repellent to repel pests in gardens. Garlic extracts can be effective in repelling insects such as aphids, mosquitoes, and spider mites.",
        FunFact: "In ancient times, garlic was believed to have magical properties and was even used as a protective charm against vampires and evil spirits. This belief originated from the strong odor of garlic, which was thought to repel supernatural beings. So, next time you cook with garlic, remember its historic reputation as a powerful protector!",
        Image: "images/garlic.jpg"
    },
    plant92: {
        EnglishName: "Starbur",
        NepaliName: "",
        ScientificName: "Praxelis clematidea H",
        FamilyName: "Asteraceae",
        PhysicalFeatures: "(Herb)Starbur is a herbaceous plant that reaches a height of about 1 to 2 feet. The plant features slender, branching stems covered in small, serrated leaves that are opposite in arrangement. The leaves are elongated and lance-shaped, with a slightly hairy texture. The most distinctive feature of this plant is its small, white to pale lavender flowers clustered together. As the plant matures, it produces numerous small seeds covered in spines.",
        Importance: "1.	Different parts of this plant are used for their medicinal properties. The leaves and stems are believed to have anti-inflammatory and analgesic properties and are used to treat conditions like rheumatism, arthritis, and muscle pain.<br><br>2.	This plant has been found to possess allelopathic properties, which means it can release chemicals that inhibit the growth of other plants nearby.<br><br>3.	This plant can also be used as a forage plant as it is a nutritional feed for cattle especially during the time of low vegetation availability.",
        FunFact: "The fruits of this plant are small and covered with numerous spines. When the fruits mature, they become dry and brittle. When touched or brushed against, the spines detach easily and stick to clothing or animal fur, aiding in the dispersal of the seeds. This interesting adaptation of the plant helps it to spread and colonize new areas. So, next time you encounter this plant, be careful not to get too close, or you might end up with some prickly visitors!",
        Image: "images/starbur.webp"
    },
    plant93: {
        EnglishName: "Peach blossom",
        NepaliName: "Aru",
        ScientificName: "Prunus persica T",
        FamilyName: "Rosaceae",
        PhysicalFeatures: "(Tree)The Peach is a deciduous fruit tree with a rounded, spreading habit. It typically grows to a height of 4 to 8 meters. The tree has smooth, reddish-brown bark and dark green leaves that are arranged alternately on the branches. During the blooming season, Peach trees produce showy, fragrant flowers that can range in color from pale pink to deep pink. The fruit of this plant is fleshy with skin that can be yellow, orange, or reddish in color. Inside, the fruit contains a juicy, sweet flesh surrounding a hard pit.",
        Importance: "1.	The fruits of this plant are highly valued for their delicious flavor and are widely consumed as fresh fruits. They can also be used in various culinary preparations such as pies, tarts, jams etc.<br><br>2.	Peaches are rich in vitamins, minerals, and dietary fiber. They contain vitamins A, C, and E, as well as potassium and antioxidants, which contribute to overall health and well-being.<br><br>3.	This plant is believed to have antioxidant and anti-inflammatory properties, and may aid digestion, promote healthy skin, and support immune function.<br><br>4.	Peach cultivation is an important agricultural industry in various places, providing employment opportunities and contributing to the local economy through the production and sale of fresh fruit, processed products, and tree nursery business.",
        FunFact: "Peaches are often associated with summer and are a symbol of longevity and immortality in Chinese culture. In Chinese folklore, it is believed that peaches possess magical properties and grant eternal life. As a result, peaches hold a special place in Chinese mythology and are often depicted in art and literature as a symbol of longevity and good fortune.",
        Image: "images/peach blossom.jpg"
    },
    plant94: {
        EnglishName: "Guava",
        NepaliName: "Amba",
        ScientificName: "psidium guajava T",
        FamilyName: "Myrtaceae",
        PhysicalFeatures: "(Tree)Guava, is a small to medium-sized evergreen tree with a dense and compact crown. It typically reaches a height of 3 to 10 meters. The tree has smooth, brownish-gray bark that peels off in thin flakes. The leaves of Guava are opposite, elliptical or oval-shaped, and have a glossy appearance. They are about 5 to 15 centimeters long, with prominent veins and a leathery texture. The flowers of Guava are white and have five petals, with numerous stamens in the center. The fruit of this plant is a round or pear-shaped berry, usually about 5 to 10 centimeters in diameter, with a green or yellowish-green skin that turns yellow when ripe. The flesh is juicy and ranges in color from white to pink or red, depending on the variety, with small, edible seeds in the center.",
        Importance: "1.	Guava fruits are highly valued for their unique flavor, aroma, and nutritional content. The tangy and sweet taste of guava makes it a popular choice in many tropical cuisines.<br><br>2.	Guava is known for its medicinal properties as it aids digestion, boosts the immune system, promotes heart health, regulates blood sugar levels, and improves skin health.<br><br>3.	Guava is a nutritious fruit that is low in calories and high in vitamins, minerals, and dietary fiber. It is a good source of vitamin C, vitamin A, potassium, and folate, making it a valuable addition to a healthy diet.<br><br>4.	Guava cultivation is an important in many tropical and subtropical regions as the fruit is commercially grown and exported to various countries.",
        FunFact: "Guava has a really high vitamin C content, In fact, guava has one of the highest concentrations of vitamin C among fruits. A single guava fruit can provide up to four times the recommended daily intake of vitamin C, making it an excellent natural source of this essential nutrient. So, enjoying a guava not only also helps support your overall health.",
        Image: "images/guava.jpg"
    },
    plant95: {
        EnglishName: "Bracken fern",
        NepaliName: "Sunitako paat",
        ScientificName: "pteridium aquilinum H",
        FamilyName: "Dennstaedtiaceae",
        PhysicalFeatures: "Bracken Fern is a herbaceous plant large, triangular leaflets that can grow up to several feet in height. They emerge from a central point and have a delicate appearance due to their intricate branching structure. Each leaflet is composed of numerous smaller leaflets, giving it a feathery and airy appearance. The leaflets are lance-shaped and deeply divided, giving it an elegant texture. The fronds are a vibrant green color and have a glossy surface. Bracken Fern forms dense clusters or colonies, creating a lush and verdant presence in the areas it inhabits.",
        Importance: "1.	Lettuce is primarily used as a leafy green vegetable in various culinary preparations since its crisp texture makes it an ingredient that can be incorporated into a wide range of dishes.<br><br>2.	Lettuce is low in calories and rich in essential nutrients, including vitamins A, C, and K, as well as folate and fiber. It is also a good source of antioxidants and provides hydration.<br><br>3.	Lettuce contains dietary fiber, which promotes healthy digestion and aids in maintaining regular bowel movements. Fiber can also help in managing weight and maintaining overall gut health.<br><br>4.	Lettuce is commercially grown on a large scale and is an important crop in the agriculture and horticulture industries. It is traded globally and has economic importance.",
        FunFact: "Lettuce is believed to have originated in ancient Egypt, where it was cultivated for its leaves. It was highly valued by the Egyptians and was considered a symbol of fertility and regeneration. In fact, lettuce seeds were even buried with pharaohs to accompany them in the afterlife. Today, lettuce remains a widely enjoyed and versatile vegetable, continuing to delight people with its refreshing taste and crisp texture.",
        Image: "images/bracken fern.jpg"
    },
    plant96: {
        EnglishName: "Nepal dock",
        NepaliName: "Pani palungo",
        ScientificName: "Rumex nepalensis H",
        FamilyName: "Polygonaceae",
        PhysicalFeatures: "(Herb)Nepal Dock is a perennial herbaceous plant that grows in a rosette form. It typically reaches a height of about 30-60 centimeters. The plant has long, slender, and erect stems that bear alternate leaves. The leaves are dark green in color, and they have prominent veins. The plant produces small, greenish-yellow flowers that are arranged in clusters on tall, branched stems. The flowers eventually give rise to small, triangular seeds. ",
        Importance: "1.	Various parts of the plant are used to treat a range of ailments. It is believed to have diuretic, laxative, and anti-inflammatory properties. It has been used to alleviate symptoms of conditions such as constipation, urinary tract infections, and skin disorders.<br><br>2.	The extensive root system of this plant help to stabilize the soil while the shoot part can also provide food for various animals.",
        FunFact: "It is commonly known as 'Himalayan Dock' named after its native range in the Himalayan region, where it thrives in diverse landscapes and altitudes. The plant has adapted to survive in harsh conditions, including high elevations and cold climates. Its ability to thrive in challenging environments showcases the resilience and adaptability of plant life.",
        Image: "images/nepal dock.webp"
    },
    plant97: {
        EnglishName: "Yellow snapdragon",
        NepaliName: "Bhyagute phool",
        ScientificName: "Antirrhinum braun H",
        FamilyName: "Plantaginaceae",
        PhysicalFeatures: "(Herb)Yellow Snapdragon is a flowering plant that features beautiful yellow flowers in a distinctive snapdragon shape. The plant grows as an upright herbaceous perennial, reaching a height of around 60 centimeters. It has multiple slender stems with leaves that are grayish-green in color. The flowers are clustered at the top of the stems and have a tubular shape with a wide, open mouth. The petals are bright yellow, and the lower petal forms a prominent pouch-like structure. ",
        Importance: "1.	The vibrant yellow flowers of this plant enhances the ornamental value of this plant. Its bright flowers and unique shape make this plant a popular choice in gardens and bouquets.<br><br>2.	The flowers of snapdragon attract pollinators and other insects. Pollinators are crucial for the ecological balance whereas the insects attract small birds and other insects.<br><br>3.	They fit in with cool season flowers as snapdragons can bloom in part shade too.<br><br>4.	The flowers and leaves of snapdragon have been used as traditional herbal medicine for treating several symptoms and diseases, including watery eyes, gum scurvy, hemorrhoids, ulcers, liver disorder, and tumors.",
        FunFact: "The flowers of this plant are called snapdragons because when you squeeze the sides of the flower gently, the 'mouth' of the flower will open and close, resembling the jaws of a dragon. This unique characteristic has earned it the nickname 'dragon flower'.",
        Image: "images/yellow snapdragon.jpg"
    },
    plant98: {
        EnglishName: "Tiger grass",
        NepaliName: "Kansful",
        ScientificName: "Thysanolaena latifolia H",
        FamilyName: "Poaceae",
        PhysicalFeatures: "(Herb)Tiger Grass is a perennial grass that is native to Southeast Asia. It has a robust and vigorous growth habit, with long, arching stems that can reach heights of up to 4 meters. The leaves are large, broad, and deep green in color, with prominent parallel veins running along their length. The leaf blades have a rough texture and sharp edges. The root system of this plant is fibrous and extensive, enabling it to anchor firmly in the soil and absorb water and nutrients efficiently. ",
        Importance: "1.	Tiger grass is a fast-growing grass with high biomass production. It is commonly used as a feedstock for bioenergy production and can be utilized for the generation of biofuels.<br><br>2.	Its large inflorescences are used in making brooms due to its shape, quality, and durability. This also provides economic importance to the plant.<br><br>3.	Tiger grass is also known to be a useful skin product due to its anti-inflammatory, wound healing and dullness removing properties.<br><br>4.	Tiger grass is also used as forage for cattle due to its nutritional leaves. Also this plant has been used in land reclamation projects due to its ability to thrive in harsh conditions.",
        FunFact: "This plant is named tiger grass due to a legend according to which injured tigers rub themselves against the stalks of the plant to heal wounds. This story actually says it all about the wonderful healing properties of tiger grass and also provided for its nickname 'herb of long life'.",
        Image: "images/tigergrass.jpg"
    },
    plant99: {
        EnglishName: "Peepal Tree",
        NepaliName: "Peepal",
        ScientificName: "Ficus religiosa",
        FamilyName: "Moraceae",
        PhysicalFeatures: "(Tree)Peepal trees can grow quite large, reaching heights of 20 to 30 meters or even more, depending on the environmental conditions. The bark of the Peepal tree is smooth, light gray, and often becomes mottled as the tree ages. Similarly, these trees have ariel roots which grow from the branches and hang down to the ground, giving the tree a unique appearance. Likewise, Peepal trees are deciduous, which means they shed their leaves during the dry season and grow new ones in favorable conditions.",
        Importance: "1.	The Peepal tree is considered sacred in several religions, especially in Hinduism, Buddhism, and Jainism. It is often associated with various deities and gods and is considered as a symbol of wisdom, knowledge, and enlightenment.<br><br>2.	While the Peepal tree is not primarily cultivated for timber, its wood can be used for making small utility items and craftwork.<br><br>3.	As a large deciduous tree, the Peepal contributes to the environment by providing shade and cooling the surrounding areas. It also acts as habitat and food for various animals.",
        FunFact: "The Peepal tree's large heart-shaped leaves, which are typical of the species, are prone to water loss due to their size and exposure to the elements. To cope with water scarcity and protect itself from dehydration, the tree selectively sheds some of its leaves. This self-pruning behavior ensures that the tree retains only the essential number of leaves it can sustain with available water resources.",
        Image: "images/peepal.jpg"
    },
    plant100: {
        EnglishName: "Peanut Cactus",
        NepaliName: "Peanut Cactus",
        ScientificName: "Echinopsis chamaecereus",
        FamilyName: "Cactaceae",
        PhysicalFeatures: "The Peanut Cactus is a relatively small cactus, typically growing up to about 10 to 20 centimeters in height and around 6 centimeters in diameter. It has cylindrical shape, with multiple ribs running along its length. The stem is divided into segments that give it a segmented appearance. Similarly, the flowers of this plant are beautiful, funnel-shaped flowers and are relatively large compared to the size of the cactus, and they come in various colors, including pink, red, orange, and sometimes yellow or white.",
        Importance: "1.	The Peanut Cactus is highly valued for its attractive and unique appearance. Its cylindrical shape, segmented stems, and colorful flowers make it a popular choice for ornamental gardening and indoor plant displays.<br><br>2.	Due to its small size and adaptability to indoor conditions, the Peanut Cactus is commonly grown as a houseplant. It can thrive in containers and makes for an excellent addition to windowsills or small spaces.",
        FunFact: "The Peanut Cactus, known for its 'peanut-like' appearance, can 'dance' with the sun! Its flowers follow the sunlight, facing upward during the day and gracefully turning downward as evening approaches. This unique 'circadian flower movement' helps protect the flowers from nighttime dew and potential pests, adding to the cactus's charm and allure.",
        Image: "images/peanut cactus.jpg"
    },
    plant101: {
        EnglishName: "Pansy",
        NepaliName: "Putali Phul",
        ScientificName: "Viola × wittrockiana",
        FamilyName: "Violaceae",
        PhysicalFeatures: "(Herb)Pansy flowers vary in size, but they typically have a diameter of around 5 to 7.5 centimeters. The flowers of this plant are large with five petals arranged in a symmetrical pattern. The petals come in various colors, including shades of purple, yellow, orange, blue, white, and combinations of these colors and are velvety in texture, which gives them a soft and slightly fuzzy appearance. Likewise, some pansy varieties may have a subtle, pleasant fragrance, though not all varieties exhibit a scent.",
        Importance: "1.	Pansies are primarily cultivated for their attractive flowers. They come in a wide range of colors and patterns, making them a popular choice for adding vibrant displays to gardens and landscapes.<br><br>2.	Pansies are edible flowers and can be used to decorate and add color to salads, desserts, and other dishes.<br><br>3.	Pansies have a history of traditional medicinal uses. Some cultures have used pansy extracts for their alleged anti-inflammatory, expectorant, and diuretic properties.",
        FunFact: "The name 'pansy' is derived from the French word 'pensée,' which means 'thought.' Pansies got this name because their unique face markings resemble a human face, and it was believed that the flower's appearance was like a person lost in thought. As a result, pansies have been associated with various symbolic meanings, including remembrance, reflection, and free thinking. These delightful flowers have a rich cultural history and continue to captivate people with their beauty and charm.",
        Image: "images/pansy.jpg"
    },
    plant102: {
        EnglishName: "Spinach",
        NepaliName: "Palungo Saag",
        ScientificName: "Spinacia oleracea",
        FamilyName: "Amaranthaceae",
        PhysicalFeatures: "(Herb)The leaves of spinach are its most prominent feature whose size can vary, but they are generally medium-sized, ranging from 2 to 6 inches in length. They are dark green, broad, and have a smooth or slightly crinkled surface. The stem of this plant is tender and non-woody that are often green or purplish in color. The stems are relatively thin and not as significant as the leaves. Similarly, the root system of spinach consists of a fibrous network of roots that anchor the plant in the soil and absorb water and nutrients.",
        Importance: "1.	Spinach is a powerhouse of essential nutrients. It is rich in vitamins, including vitamin A, vitamin C, vitamin K, and folate. It also contains minerals like iron, calcium, potassium, and magnesium.<br><br>2.	The high levels of potassium and folate in spinach help regulate blood pressure and support heart health. The antioxidants present in spinach may also help reduce oxidative stress and inflammation, further benefiting cardiovascular health.<br><br>3.	Spinach is a versatile vegetable used in various culinary applications. It can be enjoyed raw in salads or cooked in a variety of dishes such as spinach soups, stews, quiches, and pasta dishes.",
        FunFact: "Spinach is a 'photoperiodic' plant, which means its growth and reproductive processes are influenced by the length of daylight it receives. As the days get longer in spring and early summer, spinach starts to bolt, which means it rapidly produces a flower stalk and goes to seed.",
        Image: "images/spinach.jpg"
    },
    plant103: {
        EnglishName: "Orange",
        NepaliName: "Suntala",
        ScientificName: "Citrus sinensis",
        FamilyName: "Rutaceae",
        PhysicalFeatures: "(Tree)Orange trees are small to medium in size. They typically grow between 6 to 9 meters tall, but some plants may remain smaller. The leaves of an orange tree are glossy, dark green, and oblong or oval in shape. They are typically 10 to 15 cm long and have a pointed tip. Similarly, the fruit of the orange tree, commonly known as an orange, is a type of citrus fruit. Oranges are round and typically bright orange in color, but the shade can vary depending on the specific variety. The skin is thick and somewhat rough to touch, with a sweet to tangy flesh inside that is divided into segments.",
        Importance: "1.	Oranges, being citrus fruits, are renowned for their high vitamin C content which is essential for a healthy immune system, collagen production, and the absorption of iron from plant-based foods.<br><br>2.	The most well-known use of oranges is as a delicious and nutritious fruit. Oranges are consumed fresh, juiced, or used in various culinary applications such as desserts, salads, and beverages.<br><br>3.	Oranges are a primary source of orange juice, which is one of the most popular fruit juices worldwide. The orange plant plays a crucial role in the beverage industry, providing a refreshing and nutritious drink.<br><br>4.	The pleasant and citrusy scent of oranges is utilized in perfumes, cosmetics, and various flavorings for food and beverages.",
        FunFact: "Oranges are not naturally occurring fruits. They are actually a hybrid of two other citrus fruits – the pomelo (Citrus maxima) and the mandarin (Citrus reticulata). The exact origins of oranges are believed to trace back to ancient Southeast Asia.",
        Image: "images/orange.jpg"
    },
    plant104: {
        EnglishName: "Onion",
        NepaliName: "Pyaj",
        ScientificName: "Allium cepa",
        FamilyName: "Amaryllidaceae",
        PhysicalFeatures: "The most recognizable part of the onion is the bulb, also known as the onion bulb or onion head. It is a round to slightly flattened, underground storage structure that stores nutrients for the plant. Onions can also range in size from small pearl onions to large, softball-sized bulbs. The size can depend on the specific variety and growing conditions. Similarly, onions have a strong, pungent aroma, especially when cut or sliced. This aroma is due to volatile compounds released from the onion's cells.",
        Importance: "1.	Onions are one of the most versatile vegetables used in cooking worldwide. They add flavor and aroma to a wide variety of dishes, including soups, stews, sauces, salads, stir-fries, and many more.<br><br>2.	Onions are a good source of essential nutrients such as vitamin C, vitamin B6, potassium, and dietary fiber. They contribute to a balanced and nutritious diet.<br><br>3.	Onions contain compounds that have been associated with heart health benefits, including the potential to reduce blood pressure and improve cholesterol levels.",
        FunFact: "Cutting onions can make you cry because they release a chemical irritant called syn-propanethial-S-oxide. When you slice into an onion, it damages its cells, causing the release of this irritant. When the syn-propanethial-S-oxide comes into contact with your eyes, it stimulates your tear glands to produce tears, leading to the familiar teary-eyed reaction. To reduce tears while cutting onions, you can try chilling the onion in the refrigerator before cutting, cutting the onion under running water, or using a very sharp knife to minimize cell damage. Additionally, some people wear goggles or use special onion-chopping gadgets to avoid the tear-inducing effects.",
        Image: "images/onion.jpg"
    },
    plant105: {
        EnglishName: "Butter Daisy",
        NepaliName: "Butter Daisy",
        ScientificName: "Melampodium divaricatum",
        FamilyName: "Asteraceae",
        PhysicalFeatures: "(Herb)Similarly, the leaves of Melampodium are generally simple, alternate, and have an elongated or lanceolate shape. The margins of the leaves may be smooth or slightly toothed. Butter Daisy produces bright yellow, daisy-like flowers with a characteristic central disc like petals. The flowers are about 2.5 to 3.8 centimeters in diameter. This plant typically blooms during the warmer months, producing a profusion of flowers that can last for an extended period.",
        Importance: "1.	Butter Daisy is widely cultivated as an ornamental plant in gardens and landscapes. Its bright and cheerful yellow flowers add a splash of color to outdoor spaces, making it popular among gardeners and horticulturists.<br><br>2.	Butter Daisy is relatively easy to grow and care for. It is drought-tolerant and can thrive in a variety of soil conditions, making it a suitable choice for low-maintenance gardening.",
        FunFact: "Butter Daisy is sometimes referred to as 'Blackfoot Daisy' because of its unique characteristic of having dark-colored, almost black, stems and foliage. This distinctive feature sets it apart from many other flowering plants and adds to its charm as an ornamental plant in gardens and landscapes. Despite its delicate appearance, the Butter Daisy is quite hardy and can withstand a range of growing conditions, making it a favorite among gardeners looking for a resilient and beautiful addition to their outdoor spaces.",
        Image: "images/butter daisy.jpg"
    },
    plant106: {
        EnglishName: "Mango",
        NepaliName: "Aap",
        ScientificName: "Mangifera indica",
        FamilyName: "Anacardiaceae",
        PhysicalFeatures: "(Tree)Mature mango trees can reach an impressive height of 9 to 30 meters, depending on the variety and growing conditions. The leaves of the mango tree are large, lance-shaped, and leathery. They are typically dark green on the upper surface and lighter green on the underside. Similarly, Mango trees produce small, fragrant flowers in large inflorescences called panicles. The flowers are typically yellowish-white or cream-colored and have five petals. The mango fruit is one of the most popular and sought-after fruits in the world. It is large and oval-shaped, with a single flat seed in the center. The fruit's skin can vary in color, ranging from green when unripe to shades of yellow, orange, or red when ripe.",
        Importance: "1.	Mangoes are highly nutritious and rich in vitamin C, vitamin A, vitamin E and minerals. They are a good source of dietary fiber and antioxidants, making them a healthy addition to the diet.<br><br>2.	Mangoes are used in various food products, such as jams, jellies, chutneys, pickles, and dried fruit snacks. The fruit is also processed into beverages like mango juice, nectar, and mango lassi, a popular yogurt-based drink.",
        FunFact: "Mangoes are often called the 'king of fruits' due to their popularity, delicious taste, and widespread cultivation. They have been cultivated by humans for over 4,000 years and are believed to have originated in South Asia, particularly in present-day India and Myanmar.",
        Image: "images/mango.jpg"
    },
    plant107: {
        EnglishName: "Madagascar Periwinkle",
        NepaliName: "",
        ScientificName: "Catharanthus roseus",
        FamilyName: "Apocynaceae",
        PhysicalFeatures: "(Shrub)The Madagascar Periwinkle is a small shrub, typically growing to a height of about 30 to 90 centimeters tall. The leaves of the Madagascar Periwinkle are dark green, glossy, and have a spear shaped which are arranged opposite each other along the stem. Similarly, the flowers of this plant are typically five-petaled and come in various colors, including pink, white, lavender, and shades of purple. The center of the flower often has a contrasting eye. Likewise, the Madagascar Periwinkle has a shallow and fibrous root system.",
        Importance: "1.	The Madagascar Periwinkle is widely cultivated as an ornamental plant in gardens, parks, and landscapes due to its attractive and colorful flowers.<br><br>2.	In some traditional medicinal systems, various parts of the Madagascar Periwinkle have been used to treat various ailments, such as diabetes, high blood pressure, and infections.",
        FunFact: "The Madagascar Periwinkle is not only known for its medicinal properties but also for its role in the world of fairy tales and folklore. In some cultures, the Madagascar Periwinkle is associated with tales of love and romance. It is believed that if you give a bouquet of Madagascar Periwinkle flowers to someone you love, it will bring good luck and strengthen the bonds of affection between you. This charming and colorful flower has captured the imagination of people throughout history and continues to be cherished for its beauty and symbolism of love and good fortune.",
        Image: "images/madagascar periwinkle.jpg"
    },
    plant108: {
        EnglishName: "Autumn Moor Grass",
        NepaliName: "Ato Charpi",
        ScientificName: "Sesleria autumnalis H",
        FamilyName: "Poaceae",
        PhysicalFeatures: "(Herb)Autumn Moor Grass is a perennial grass known for its clump-forming growth habit. It typically reaches a height of around 30 to 60 centimeters (12 to 24 inches). The grass has narrow, arching leaves that are green in color. In late spring to early summer, it produces delicate, upright flower spikes that turn beige or pale brown as they mature. This cool-season grass begins the season with bright green blades. In late summer and early fall, it produces silvery inflorescences that complement its golden-hued autumn foliage and persist throughout the winter.",
        Importance: "1.	Due to its clump-forming nature and extensive root system, it is effective in preventing soil erosion. It stabilizes slopes and embankments by holding the soil in place with its fibrous roots.<br><br>2.	Because of its high pH tolerance, cold hardiness, and drought tolerance, it is ideal for green roofs.",
        FunFact: "The Madagascar Periwinkle is not only known for its medicinal properties but also for its role in the world of fairy tales and folklore. In some cultures, the Madagascar Periwinkle is associated with tales of love and romance. It is believed that if you give a bouquet of Madagascar Periwinkle flowers to someone you love, it will bring good luck and strengthen the bonds of affection between you. This charming and colorful flower has captured the imagination of people throughout history and continues to be cherished for its beauty and symbolism of love and good fortune.",
        Image: "images/autumn moor grass.jpg"
    },
    plant109: {
        EnglishName: "Chayote",
        NepaliName: "Iskus ",
        ScientificName: "Sechium edule H",
        FamilyName: "Cucurbitaceae",
        PhysicalFeatures: "Chayote is a perennial vine that belongs to the gourd family, Cucurbitaceae. It has a sprawling growth habit with long, trailing vines that can reach lengths of several meters. The plant produces large, wrinkled leaves and tendrils that aid in climbing and support. It bears small white unisexual flowers and green pear-shaped fruits with furrows. The fruit of the chayote plant is the main point of interest, which is a pear-shaped or squashed gourd-like vegetable. Each fruit is about 7.5 to 10 cm long and contains one seed embedded in the green to green-white flesh. The leaves are susceptible to anthracnose in humid climates. ",
        Importance: "1.	 It is widely used as a vegetable in various culinary preparations. It has a mild and crisp texture with a subtle flavor that pairs well with different dishes. <br><br>2.	It historically used for treating conditions like high blood pressure, digestive disorders, and inflammation.<br><br>3.	The fibrous material from the fruit's shell can be used to make natural scrubbers or as an ingredient in compost.",
        FunFact: "Chayote is often referred to as a 'vegetable pear' due to its shape and texture. The fruit is technically a type of squash, and while it is typically consumed as a vegetable, it is botanically classified as a fruit",
        Image: "images/chayote.jpg"
    },
    plant110: {
        EnglishName: "Nepalese Fiddle Dock",
        NepaliName: "",
        ScientificName: "Rumex nepalensis",
        FamilyName: "Polygonaceae",
        PhysicalFeatures: ": Rumex pulcher, commonly known as Fiddle Dock, is a perennial herbaceous plant. It has long, slender stems that can reach heights of up to 1 meter (3 feet). The leaves are lanceolate or ovate in shape and often have wavy or undulating margins. The flowers are small and inconspicuous, forming clusters on long, branching inflorescences.",
        Importance: "1. Fiddle Dock provides a valuable food source for wildlife, particularly for various bird species. The seeds of the plant are consumed by birds, which aids in their diet and contributes to seed dispersal.<br><br>2. The extensive root system of Fiddle Dock helps in stabilizing soil, especially in areas prone to erosion. The plant's roots penetrate deep into the ground, helping to hold the soil in place and prevent erosion.<br><br>Fiddle Dock plays a role in nutrient cycling within ecosystems. As a member of the Polygonaceae family, it is known to accumulate and cycle nutrients, contributing to the overall health and fertility of the soil.",
        FunFact: ": The common name 'Fiddle Dock' refers to the shape of the leaves, which resemble the body of a fiddle or violin. This distinctive leaf shape adds visual interest to the plant and contributes to its unique appearance.",
        Image: "images/nepalese fiddle duck.jpg"
    },
    plant111: {
        EnglishName: "Giant Bramble",
        NepaliName: "Pothra",
        ScientificName: "alceifolius S",
        FamilyName: "Rosaceae",
        PhysicalFeatures: "Rubus alceifolius, commonly known as Giant Bramble, is a species of bramble in the Rosaceae family. It is a large, vigorous, and thorny shrub that can grow up to several meters in height. The plant produces long, arching stems with prickly thorns. The leaves are pinnately compound, typically with three to five leaflets, and have a rough texture. It produces edible fruits that are similar to blackberries. The fruits are typically dark purple to black when ripe and have a sweet-tart flavor. It is capable of covering other plants and forming dense thickets, due to its ability to grow vegetatively and its barbed canes. It readily invades developing pastures, particularly on newly cleared land, which reduces pasture productivity and access to water. It inhabits wet gullies, creek banks, the perimeter of rainforest areas and the edges of logging tracks and roadsides.",
        Importance: "1.	 The fruits can be consumed fresh, used in jams, jellies, pies, and other culinary preparations.<br><br>2.	The root bark is a stronger astringent and is also useful in cases of diarrhea as well as spasmodic coughs.<br><br>3.	Ripe juice of bramble fruit is used to make juices and liquor like whiskey.",
        FunFact: "Brambles occur naturally throughout the world, especially in temperate areas, and a number are invasive species outside their native range.",
        Image: "images/giant bramble.jpg"
    },

    plant112: {
        EnglishName: "Indian Hemp",
        NepaliName: "Ganja",
        ScientificName: "Cannabis sativa ",
        FamilyName: "Cannabaceae",
        PhysicalFeatures: "Indian Hemp, also known as Cannabis sativa, is an annual herbaceous plant. It has a tall, erect growth habit, reaching heights of up to 2-4 meters. The plant has palmate leaves with serrated edges and elongated leaflets. The slender cane like stalks is hollow except at the tip and base.  Female plants produce small, greenish flowers that are grouped in dense clusters. Pollen-producing flowers form many-branched clusters on staminate, or male, plants. The plant is known for its production of resinous glandular trichomes, which contain various compounds including cannabinoids. Its grown in temperate zones as an annual cultivated from seed. It is resistance to UV light, mold, and mildew.",
        Importance: "1.	It contains cannabinoids, such as THC (tetrahydrocannabinol) and CBD (cannabidiol), which have various therapeutic effects. These compounds are used in medical treatments for conditions like chronic pain, epilepsy, multiple sclerosis, and nausea associated with chemotherapy.<br><br>2.	Its stalk can be processed to obtain strong and durable fibers. These fibers are used to make textiles, ropes, paper, and other products.<br><br>3.	It is rich in protein, essential fatty acids (omega-3 and omega-6), vitamins, and minerals. Its seeds are used in food products like protein powders, oils, and snack bars.<br><br>4.	It is a fast-growing plant that can help with phytoremediation by absorbing contaminants from the soil",
        FunFact: "Indian Hemp has a long history of use by various cultures for its psychoactive properties. The resinous glands on the flowers and leaves, known as trichomes, contain cannabinoids that can induce psychoactive effects when consumed or inhaled. These effects have led to its recreational use and cultural significance in some societies.",
        Image: "images/indian hemp.jpg"
    },
    plant113: {
        EnglishName: "Japanese Jasmine/Common Jasmine",
        NepaliName: "Chameli",
        ScientificName: "Jasminum polyanthum",
        FamilyName: "Oleaceae ",
        PhysicalFeatures: "Japanese Jasmine, scientifically known as Jasminum polyanthum, is a flowering vine native to China and Myanmar. It has twining stems that can reach lengths of up to 6 meters (20 feet) or more. The leaves are opposite, compound, and composed of several small leaflets. The fragrant flowers are star-shaped and typically white, with pink buds that open to reveal a burst of color and sweet aroma.",
        Importance: "1. Japanese Jasmine is highly valued as an ornamental plant for its beautiful and fragrant flowers. It is often cultivated in gardens, landscapes, and containers. The vine-like growth habit makes it suitable for trellises, fences, or arbors, where it can climb and create a visually appealing display.<br><br>2. : One of the main attractions of Japanese Jasmine is its delightful fragrance. The flowers release a sweet, intense scent, particularly in the evenings, which can fill the surrounding area with a pleasant aroma. This feature makes it popular for gardeners and flower enthusiasts.<br><br>The fragrant flowers of Japanese Jasmine attract various pollinators, including bees and butterflies. By providing a nectar source, the plant supports local pollinator populations and contributes to the pollination of other plants in the area.",
        FunFact: "Japanese Jasmine is known for its vigorous growth rate and ability to cover large areas quickly. It is considered an invasive species in some regions where it can outcompete native vegetation and disrupt local ecosystems. Therefore, it's important to exercise caution and prevent its spread in areas where it is not native",
        Image: "images/japanese jasmine.webp"
    },
    plant114: {
        EnglishName: "Orange Day Lily",
        NepaliName: "",
        ScientificName: "Hemerocallis fulva ",
        FamilyName: "Hemerocallidaceae",
        PhysicalFeatures: "The Orange Day Lily, scientifically known as Hemerocallis fulva, is a herbaceous perennial plant with attractive orange flowers. It typically grows in clumps and can reach a height of 60-120 centimeters (2-4 feet). The plant has long, strap-like leaves that arise from a basal rosette. Each stem produces multiple trumpet-shaped flowers with six petals that are orange in color. The flowers bloom for a single day, hence the name 'Day Lily,' but numerous buds ensure a continuous display throughout the blooming period.",
        Importance: "Orange Day Lily is widely cultivated as an ornamental plant for its showy flowers. It is popular in gardens and landscapes, providing vibrant splashes of color. The plant is known for its hardiness and ability to adapt to various growing conditions, making it a favorite among gardeners.<br><br>2. The clumping habit and dense foliage of Orange Day Lily make it useful for erosion control purposes. The extensive root system helps stabilize soil on slopes or areas prone to erosion. It effectively prevents soil runoff and assists in maintaining soil health.<br><br>3. The bright orange flowers of Orange Day Lily attract pollinators such as bees and butterflies. These insects visit the flowers in search of nectar, aiding in the pollination of other plants in the vicinity. The plant plays a role in supporting pollinator populations and promoting biodiversity.",
        FunFact: "Orange Day Lily is known for its resilience and ability to thrive in various environments. It can tolerate a wide range of soil conditions and is relatively low-maintenance, making it a popular choice for beginner gardeners or those seeking a plant that can withstand diverse growing conditions. ",
        Image: "images/orange day lily.jpg"
    },
    plant115: {
        EnglishName: "Peach Tree",
        NepaliName: "Aaru",
        ScientificName: "Prunus persica ",
        FamilyName: "Rosaceae",
        PhysicalFeatures: "The Peach tree, scientifically known as Prunus persica, is a deciduous fruit tree. It typically grows to a height of 4-10 meters (13-33 feet) and has a spreading canopy. The tree has lance-shaped leaves that are arranged alternately along the branches. During spring, it produces beautiful pink or white flowers that are often fragrant. The fruits are round or slightly oblong with a fuzzy skin, and they come in various colors, including shades of yellow, orange, and red.",
        Importance: "1.	The Peach tree is primarily cultivated for its delicious and juicy fruits. Peaches are popular and widely consumed around the world due to their sweet and tangy flavor. They can be eaten fresh, used in various culinary preparations such as pies, jams, and desserts, or processed into juices and canned products.<br><br>2. Peaches are a good source of vitamins, particularly vitamin C, as well as dietary fiber, potassium, and antioxidants. They offer several health benefits and can contribute to a balanced diet.<br><br>Peach trees are also valued for their ornamental beauty. The attractive blossoms in spring make them a desirable addition to gardens and landscapes. The lush foliage and pleasing shape of the tree provide aesthetic appeal throughout the growing season.",
        FunFact: "Peaches belong to the same family as other fruit trees, such as cherries, plums, and apricots. They are native to China and have a long history of cultivation, dating back thousands of years. Peaches are associated with symbolism and cultural significance in many cultures, often representing longevity, prosperity, and good fortune.",
        Image: "images/peach tree.jpg"
    },
    plant116: {
        EnglishName: "Red French Rose",
        NepaliName: "Gulab",
        ScientificName: "Rosa gallica",
        FamilyName: "Rosaceae ",
        PhysicalFeatures: "The Red French Rose, scientifically known as Rosa gallica, is a deciduous shrub that belongs to the Rose family. It typically grows to a height of 1-1.5 meters (3-5 feet) and has thorny stems. The plant produces attractive, deep red flowers with multiple petals arranged in a symmetrical pattern. The leaves are pinnately compound, consisting of several smaller leaflets.",
        Importance: "1.	The Red French Rose is highly regarded as an ornamental plant for its beautiful and vibrant flowers. It is cultivated in gardens, landscapes, and even as a cut flower for floral arrangements. The rich red color of the flowers adds elegance and romance to any setting.<br><br>2. Roses, including the Red French Rose, have long held cultural significance. They are often associated with love, beauty, and passion. The flowers are commonly used in celebrations, weddings, and symbolic gestures of affection.<br><br>The Red French Rose is known for its delightful fragrance. The flowers emit a pleasant, classic rose scent that can fill the surrounding area with its sweet aroma. This attribute adds to its appeal as a decorative plant and enhances sensory experiences in gardens and outdoor spaces.",
        FunFact: "Rosa gallica, the Red French Rose, is one of the oldest cultivated rose species. It has a rich history and is considered a classic and iconic rose variety. The Red French Rose, along with other Gallica roses, played a significant role in the development of modern rose hybrids and cultivars.",
        Image: "images/red french rose.webp"
    },
    plant117: {
        EnglishName: "Ribbon Grass",
        NepaliName: "",
        ScientificName: "Phalaris arundinacea ",
        FamilyName: "Poaceae ",
        PhysicalFeatures: "Ribbon Grass, scientifically known as Phalaris arundinacea, is a perennial grass species. It typically grows in clumps and can reach heights of 60-120 centimeters (2-4 feet). The plant has long, narrow leaves that are green with white or cream-colored stripes running along the blades. The flowers are small and inconspicuous, forming in clusters on tall stems during the summer.",
        Importance: "1.	Ribbon Grass is primarily cultivated as an ornamental grass for its attractive foliage. The variegated leaves with their distinctive striped pattern add visual interest and texture to gardens and landscapes. They can be used as accent plants, borders, or ground covers, providing a striking contrast among other plants.<br><br>2. Due to its rhizomatous growth habit and dense root system, Ribbon Grass is often used for erosion control purposes. It helps stabilize soil on slopes, riverbanks, or areas prone to erosion. The extensive root network binds the soil together, preventing soil erosion and improving soil health.<br><br> 3. Ribbon Grass is commonly found in wetland habitats and can be used in wetland restoration projects. Its tolerance to wet conditions makes it suitable for stabilizing and restoring wetland areas, enhancing biodiversity, and providing habitat for various species.",
        FunFact: "Ribbon Grass is known for its aggressive growth and spreading habit. It can become invasive in some regions, displacing native plant species. Therefore, it is important to monitor its growth and prevent it from spreading into natural ecosystems where it can become problematic.",
        Image: "images/ribbon grass.webp"
    },
    plant118: {
        EnglishName: "Striped Barbados lily",
        NepaliName: "",
        ScientificName: "Hippeastrum striatum ",
        FamilyName: "Amaryllidaceae ",
        PhysicalFeatures: "Hippeastrum striatum, commonly known as the Striped Amaryllis or the St. Joseph's Lily, is a bulbous perennial plant. It produces large, showy flowers on tall stems. The flowers are typically trumpet-shaped and can vary in color, ranging from creamy white to pale yellow or pinkish-white, with distinct reddish-brown or maroon-colored stripes or streaks on the petals. The plant has long, strap-like leaves that emerge from the base.",
        Importance: "1.	Hippeastrum striatum is primarily cultivated as an ornamental plant for its beautiful and striking flowers. It is a popular choice among gardeners and flower enthusiasts for adding color and elegance to gardens, containers, and indoor spaces.<br><br>2. The flowers of Hippeastrum striatum are often used as cut flowers in floral arrangements. Their bold and distinctive appearance makes them an attractive choice for bouquets and flower displays.<br><br> 3. Hippeastrum striatum can be grown indoors as a potted plant. It is well-suited for container gardening and can be placed in bright indoor locations, adding a touch of natural beauty and color to interior spaces.",
        FunFact: "Hippeastrum striatum is native to South America, particularly Argentina, Uruguay, and Brazil. It is a member of the Amaryllis family and is closely related to other popular Amaryllis species. The flowers of Hippeastrum striatum are known for their eye-catching striped patterns, which contribute to their overall appeal.",
        Image: "images/striped barbados lily.jpg"
    },
    plant119: {
        EnglishName: "Tropical Puff",
        NepaliName: "",
        ScientificName: "Calathea crocata",
        FamilyName: "Marantaceae ",
        PhysicalFeatures: "Tropical Puff, scientifically known as Calathea crocata, is a species of tropical plant known for its attractive foliage and vibrant flowers. It features large, elliptical leaves with deep green coloration and distinct patterns of lighter green or yellowish markings. The undersides of the leaves are often purplish. The flowers of Tropical Puff are borne on tall stalks and are usually orange or reddish-orange in color, resembling puffs or tufts.",
        Importance: "1.	Tropical Puff is primarily cultivated as an ornamental plant for its beautiful foliage and striking flowers. It is commonly grown as a houseplant or in shaded areas of gardens and landscapes. The colorful leaves and vibrant flowers add tropical charm and visual interest to indoor and outdoor spaces.<br><br>2. Like many other Calathea species, Tropical Puff has been recognized for its air-purifying properties. It helps improve indoor air quality by filtering out toxins and pollutants, thus creating a healthier environment.<br><br>3. Tropical Puff thrives in shaded or partially shaded locations. It is an ideal choice for areas with lower light levels, such as under tree canopies or indoors in rooms with limited sunlight. Its ability to tolerate low light conditions makes it a popular choice for indoor gardening.",
        FunFact: "The vibrant flowers of Tropical Puff are not only visually appealing but also attract pollinators, such as butterflies and hummingbirds. The showy blooms and their nectar serve as a food source for these creatures, contributing to the overall biodiversity and ecological value of the plant.",
        Image: "images/tropical puff.jpg"
    },
    plant120: {
        EnglishName: "Floss flower",
        NepaliName: "",
        ScientificName: "Ageratum houstonianum",
        FamilyName: "Asteraceae",
        PhysicalFeatures: "(herb)The most notable feature of the floss flower is its flower heads. These flower heads are composed of numerous tiny individual flowers clustered together. The flower heads have a fluffy, tufted appearance.  Likewise, the stems of the floss flower are usually erect and slightly hairy. They may have a reddish or purplish tinge. Floss flowers typically grow to a height of about 15 cm to 60 cm, depending on the variety and growing conditions.",
        Importance: "1.	The floss flower is grown for its attractive and colorful flower heads, which come in shades of blue, purple, pink, and white. It adds a splash of color to gardens, borders, and containers.<br><br>2.	The vibrant blooms of floss flower can attract pollinators like bees and butterflies to your garden, contributing to overall biodiversity and the health of your ecosystem.",
        FunFact: "The Madagascar Periwinkle is not only known for its medicinal properties but also for its role in the world of fairy tales and folklore. In some cultures, the Madagascar Periwinkle is associated with tales of love and romance. It is believed that if you give a bouquet of Madagascar Periwinkle flowers to someone you love, it will bring good luck and strengthen the bonds of affection between you. This charming and colorful flower has captured the imagination of people throughout history and continues to be cherished for its beauty and symbolism of love and good fortune.",
        Image: "images/floss flower.jpg"
    },
    plant121: {
        EnglishName: "False Heather",
        NepaliName: "",
        ScientificName: "Cuphea hyssopifolia",
        FamilyName: "Lythraceae",
        PhysicalFeatures: "(Shrub)False heather is a small, low-growing plant that typically reaches a height of about 30 to 45 cm and spreads to a similar width. False heather produces numerous small, tubular flowers that are clustered along the stems. The flowers are typically in shades of pink, although there are also white and lavender varieties available. Similarly, the leaves are tiny, narrow, and lance-shaped and are typically small and densely packed along the stems.",
        Importance: "1.	False heather is primarily grown for its ornamental value. Its small, delicate flowers and dense foliage make it a charming addition to gardens, landscapes, and container gardens.<br><br>2.	Due to its low-growing and spreading nature, false heather can be used as a ground cover to fill in spaces between larger plants or in areas where grass might be difficult to grow.",
        FunFact: "Despite its common name 'false heather,' false heather is not actually related to true heather plants which belong to the Ericaceae family. True heather is a different type of flowering plant with a similar appearance but distinct botanical characteristics. False heather, on the other hand, belongs to the family Lythraceae and is native to Mexico and parts of Central America. So, the name 'false heather' reflects its visual similarity to true heather but indicates its different botanical lineage.",
        Image: "images/false heather.jpg"
    },
    plant122: {
        EnglishName: "Doubtful knight's spur/Larkspur",
        NepaliName: "",
        ScientificName: "Consolida ajacis",
        FamilyName: "Ranunculaceae",
        PhysicalFeatures: "(Herb)The flowers of Consolida ajacis are the most distinctive feature. They grow on long, slender stalks and form spikes or racemes. Larkspur flowers come in a range of colors, including various shades of blue, purple, pink, white, and sometimes even red. On average, larkspur plants typically reach a height of about 60 to 90 centimeters), although some cultivars can grow taller. Likewise, the leaves are typically green and alternate along the stems and are often lobed and have a somewhat fern-like appearance.",
        Importance: "1.	Consolida ajacis is primarily cultivated as an ornamental plant due to its beautiful and unique flowers. It adds vertical interest and vibrant color to gardens, flower beds, and borders.<br><br>2.	Larkspur flowers have been used as a natural source of dye for textiles and fabrics. Different parts of the plant can yield various shades of color.",
        FunFact: "The name 'larkspur' has an interesting origin. It is said that the name 'larkspur' comes from the shape of the flower's spur, which resembles the spur found on the hind legs of a lark, a small songbird. This unique and imaginative association between the flower's structure and the characteristics of a bird gives larkspur its charming and memorable name.",
        Image: "images/larkspur.jpg"
    },
    plant123: {
        EnglishName: "Dallis grass",
        NepaliName: "",
        ScientificName: "Paspalum dilatatum",
        FamilyName: "Poaceae",
        PhysicalFeatures: "(Herb)On average, Dallis grass typically reaches a height of about 60 to 90 centimeters when left to grow naturally. The leaf blades of dallis grass are relatively wide, ranging from 3 to 15 mm in width. They are dark green in color and can be coarse in texture. The leaf blades are attached to sheaths that wrap around the stem. The sheaths are often purplish at the base and may have fine hairs. Similarly, it has a fibrous root system that helps anchor the plant and absorb water and nutrients from the soil.",
        Importance: "1.	As a grass, dallis grass contributes to soil health by adding organic matter through its root system and by preventing soil compaction<br><br>2.	Dallis grass has a fibrous root system that helps stabilize soil and control erosion, particularly in areas prone to soil degradation and erosion.",
        FunFact: "Dallis grass was named after A.T. Dallis, a Scottish gardener and horticulturist who worked in the United States during the 19th century. His contributions to botany and plant cultivation led to the naming of this grass in his honor.",
        Image: "images/dallis grass.jpg"
    },
    plant124: {
        EnglishName: "Coriander",
        NepaliName: "Dhania",
        ScientificName: "Coriandrum sativum",
        FamilyName: "Apiaceae",
        PhysicalFeatures: "(herb)The flowers of coriander are small and white or pale pink in color. They are arranged in umbels, which are umbrella-like clusters. Similarly, Coriander has flat, parsley-like leaves that are feathery and divided into smaller segments. The leaves are bright green and have a distinctive aroma. Coriander leaves have a fresh, slightly citrusy flavor that adds a unique taste to dishes. The seeds have a warmer, nuttier flavor that is often used in spice blends. Likewise, the plant has slender, branched stems that can grow up to about 20-60 cm in height.",
        Importance: "1.	Coriander is a staple herb in many cuisines around the world, including Indian, Middle Eastern, Mexican, Thai, and Mediterranean cuisines. Both the leaves and the seeds are used to add flavor and aroma to a wide range of dishes.<br><br>2.	Coriander is often used as a natural remedy to help with digestion and alleviate bloating, gas, and indigestion. It is believed to have carminative properties that can help soothe the digestive tract.<br><br>3.	Coriander oil has been used historically as a natural preservative for pickling and preserving foods due to their antimicrobial properties.",
        FunFact: "Two-in-One Herb: Coriander is a unique herb in that it is often used in two distinct forms with different names and flavors. The fresh, green leaves of the coriander plant are commonly known as 'cilantro', while the dried seeds of the same plant are referred to as 'coriander seeds.' What's interesting is that cilantro and coriander seeds have distinctly different flavors. Cilantro leaves have a fresh, citrusy taste, while coriander seeds have a warm, nutty, and slightly spicy flavor.",
        Image: "images/coriander.jpg"
    },
    plant125: {
        EnglishName: "Coppertone sedum",
        NepaliName: "",
        ScientificName: "Sedum nussbaumerianum",
        FamilyName: "Crassulaceae",
        PhysicalFeatures: "(Herb)The leaves of Coppertone Sedum are one of its most striking features. They are thick, fleshy, and succulent, designed to store water. The leaves are oval or teardrop-shaped, about 1-2 inches long, and have a unique coppery-red to orange hue. Similarly, Coppertone Sedum produces small star-shaped flowers that typically appear in clusters at the tips of the stems. ",
        Importance: "1.	Coppertone Sedum is primarily grown for its ornamental value. Its unique coppery foliage and trailing growth make it a popular choice for adding color and texture to succulent gardens, rock gardens, container plantings, and hanging baskets.<br><br>2.	Due to its spreading growth habit, Coppertone Sedum can help control erosion on slopes and banks. Its mat-forming tendency helps stabilize soil and prevent erosion in certain landscapes.",
        FunFact: "Coppertone Sedum not only adds beauty to your garden but can also play a role similar to that of a living mulch. Its trailing growth habit and thick foliage can help suppress weed growth and retain moisture in the soil, providing a natural form of ground cover that contributes to the health of the ecosystem. This 'living mulch' effect can be particularly useful in areas where maintaining soil moisture and reducing weed competition are important considerations.",
        Image: "images/coppertone sedum.jpg"
    },
    plant126: {
        EnglishName: "Common Bean",
        NepaliName: "Simi",
        ScientificName: "Phaseolus vulgaris",
        FamilyName: "Fabaceae/legume",
        PhysicalFeatures: "Usually, common beans can reach various heights according to the growing conditions. It grows like a vine and grows according to the height of the support it’s on. The leaves of the common bean plant are typically green, alternate and is composed of three leaflets, giving the leaves a trifoliate appearance. Similarly, the stems of common bean plants are herbaceous, meaning they are not woody like the stems of trees or shrubs. They are typically climbing or twining in nature, which allows the plant to climb on structures or nearby plants for support.",
        Importance: "1.	Common beans are a rich source of essential nutrients such as protein, dietary fiber, complex carbohydrates, vitamins (including B vitamins), and minerals.<br><br>2.	Common beans are incredibly versatile in the kitchen. They can be cooked, boiled, or used in a wide variety of dishes, such as soups, stews, salads, curries, and more.",
        FunFact: "The Madagascar Periwinkle is not only known for its medicinal properties but also for its role in the world of fairy tales and folklore. In some cultures, the Madagascar Periwinkle is associated with tales of love and romance. It is believed that if you give a bouquet of Madagascar Periwinkle flowers to someone you love, it will bring good luck and strengthen the bonds of affection between you. This charming and colorful flower has captured the imagination of people throughout history and continues to be cherished for its beauty and symbolism of love and good fortune.",
        Image: "images/common bean.jpg"
    },
    plant127: {
        EnglishName: "Chives",
        NepaliName: "",
        ScientificName: "Allium schoenoprasum",
        FamilyName: "Amaryllidaceae",
        PhysicalFeatures: "(Herb)Chive leaves are slender, long, and hollow. They resemble thin, grass-like blades and are typically bright green in color. The leaves grow from a central base and can reach lengths of around 15 to 30 centimeters. Similarly, Chives produce small, round, purple or pink flowers in clusters at the top of long stems. These flower clusters can add an attractive ornamental element to the plant, and they are also edible. Chives are part of the Allium family, which includes onions and garlic. As a result, they have a mild onion flavor and a subtle, pleasant aroma.",
        Importance: "1.	Chives are primarily used as a flavorful herb in cooking. They have a mild onion flavor that adds a fresh and subtle onion taste to dishes without overpowering other flavors. Chopped chives are often used as a garnish for soups, salads, omelets, baked potatoes, and various other dishes.<br><br>2.	Chives are a low-calorie herb that adds a burst of flavor to dishes without significantly impacting caloric intake. They also contain vitamins, minerals, and antioxidants, making them a healthful addition to the diet.",
        FunFact: "Chives are believed to have been cultivated for over 5,000 years! They have a long history of use in various cultures around the world. Ancient Chinese, Egyptian, and Roman civilizations are known to have used chives both for culinary purposes and for their perceived medicinal benefits. Chives' popularity continued to grow over the centuries, and they eventually made their way into modern cuisine. Their delicate onion flavor makes them a versatile herb that can be used in a wide range of dishes, from soups and salads to sauces and omelets.",
        Image: "images/chives.jpg"
    },
    plant128: {
        EnglishName: "Canna Lilly",
        NepaliName: "",
        ScientificName: "Canna indica",
        FamilyName: "Cannaceae",
        PhysicalFeatures: "Canna lilies are known for their vibrant and showy flowers. The flower colors can range from shades of red, orange, yellow, and pink to more subdued hues. Similarly, the leaves of it are large, broad, and typically lance-shaped. They can range in color from green to variegated varieties with stripes or spots. The leaves often have a tropical appearance, resembling those of banana plants. Likewise, the stems are sturdy and can reach varying heights, depending on the specific cultivar and growing conditions. ",
        Importance: "1.	One of the primary uses of Canna indica is as an ornamental plant. Its large, colorful flowers and impressive foliage make it a popular choice for landscaping, gardens, and outdoor decor.<br><br>2.	The dense root system of this plant can help stabilize soil and prevent erosion in areas prone to erosion, such as along water bodies and slopes.<br><br>3.	While not commonly consumed, in some cultures, young shoots, flower buds, and even rhizomes of certain varieties of it have been used as food, either cooked or processed to remove bitterness.",
        FunFact: "The name 'Indian Shot' is derived from the plant's hard, round seeds. These seeds are about the size of marbles and are extremely hard. In the past, they were sometimes used as makeshift projectiles in some regions, particularly in the Caribbean and Central America. The seeds were loaded into slingshots or blowpipes and used as ammunition, earning them the name 'Indian Shot.'",
        Image: "images/canna lily.jpg"
    },
    plant129: {
        EnglishName: "Broadleaf wood sorrel",
        NepaliName: "",
        ScientificName: "Oxalis latifolia",
        FamilyName: "Oxalidaceae",
        PhysicalFeatures: "The leaves of Broadleaf Wood Sorrel are clover-like, consisting of three heart-shaped leaflets that are usually broad and distinctive. The leaves often have a bright green color and can sometimes have purple markings on the undersides. Similarly, the stems of the plant are soft and non-woody, typical of herbaceous plants. They are often slender and may be slightly reddish in color. Likewise, the flowers of Broadleaf Wood Sorrel are small and delicate, usually with five petals. They can be white, yellow, or pink, depending on the specific variety.",
        Importance: "1.	One of the notable uses of Broadleaf Wood Sorrel is as an edible plant. The leaves and stems have a tart, citrus-like flavor due to their oxalic acid content. In moderation, they can be consumed fresh in salads, used as a garnish, or even added to dishes for a touch of tanginess.",
        FunFact: "Some people refer to this plant as the 'Lucky Leaf' or 'Good Luck Plant' due to its resemblance to a four-leaf clover. While true four-leaf clovers are considered symbols of luck, the leaves of Broadleaf Wood Sorrel can sometimes have three leaflets that are heart-shaped, which can resemble a four-leaf clover at a quick glance. This similarity has led to its association with good fortune in some cultures or among those who enjoy finding rare and lucky plants.",
        Image: "images/broadleaf wood sorrel.jpg"

    },
    
    



};



// Handle Navigation
document.getElementById('homeLink').addEventListener('click', function () {
    setActiveSection('home');
});

document.getElementById('contentsLink').addEventListener('click', function () {
    setActiveSection('contents');
    populatePlantList();  // Make sure to populate the plant list when opening the contents section
});

document.getElementById('contactLink').addEventListener('click', function () {
    setActiveSection('contact');
});

// Handle Plant Selection
document.querySelectorAll('.plantLink').forEach(function (link) {
    link.addEventListener('click', function (event) {
        event.preventDefault();
        const plantId = event.target.dataset.plant;
        showPlantDetails(plantId);
    });
});

// Function to Show Specific Section
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach((section) => {
        section.classList.remove('active');
    });

    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
        activeSection.classList.add('active');
    }

    if (sectionId === 'contents') {
        populatePlantList(); // Populate plant list when contents section is shown
    }
}

// Function to Populate Plant List and Sort It
function populatePlantList() {
    const plantList = document.getElementById('plantList');
    plantList.innerHTML = '';  // Clear existing list items

    const plantNames = Object.keys(plantData);  // Get all plant keys

    // Sort plant names alphabetically
    plantNames.sort((a, b) => {
        return plantData[a].EnglishName.localeCompare(plantData[b].EnglishName);
    });

    // Add sorted plants to the list
    plantNames.forEach(function(plantId) {
        const plant = plantData[plantId];
        const listItem = document.createElement('li');
        
        const plantLink = document.createElement('a');
        plantLink.href = '#';
        plantLink.className = 'plantLink';
        plantLink.dataset.plant = plantId; // Set the plant data attribute
        plantLink.textContent = plant.EnglishName;

        listItem.appendChild(plantLink);
        plantList.appendChild(listItem);
        
        // Re-add event listener for newly created links
        plantLink.addEventListener('click', function(event) {
            event.preventDefault();
            showPlantDetails(plantId);
        });
    });
}

// Function to display plant details in a separate section
function showPlantDetails(plantId) {
    const plant = plantData[plantId]; // Access the selected plant from plantData using plantId

    if (plant) {
        document.getElementById("plantName").textContent = plant.EnglishName;
        
        document.getElementById("plantData").innerHTML = `
            <p><strong>Nepali Name:</strong> ${plant.NepaliName}</p>
            <p><strong>Scientific Name:</strong> ${plant.ScientificName}</p>
            <p><strong>Family:</strong> ${plant.FamilyName}</p>
            <p><strong>Physical Features:</strong><br>${plant.PhysicalFeatures}</p>
            <p><strong>Importance:</strong><br>${plant.Importance}</p>
            <p><strong>Fun Fact:</strong><br>${plant.FunFact}</p>
            <img src="${plant.Image}" alt="${plant.EnglishName}" class="plant-image">
        `;
        
        showSection('plantDetails'); // Switch to plant details section
    }
}

// Initially populate the list when contents section is shown for the first time
populatePlantList();
