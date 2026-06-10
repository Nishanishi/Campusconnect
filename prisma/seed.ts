import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting seeding...");

  // 1. Clean Database
  await prisma.savedCollege.deleteMany({});
  await prisma.review.deleteMany({});
  await prisma.course.deleteMany({});
  await prisma.college.deleteMany({});
  await prisma.user.deleteMany({});

  // 2. Create Dummy Users
  const passwordHash = await bcrypt.hash("student123", 10);
  const testUser = await prisma.user.create({
    data: {
      email: "student@example.com",
      name: "Arun Kumar",
      passwordHash: passwordHash,
    },
  });

  const adminUser = await prisma.user.create({
    data: {
      email: "admin@campuscompass.com",
      name: "Admin User",
      passwordHash: passwordHash,
    },
  });

  console.log("Created test users:", testUser.email, adminUser.email);

  // 3. Define College Seed Data
  const collegesData = [
    {
      name: "IIT Hyderabad",
      location: "Sangareddy",
      state: "Telangana",
      fees: 220000,
      rating: 4.8,
      avgPackage: 20.07,
      highestPackage: 65.0,
      placementRate: 92.5,
      description: "Indian Institute of Technology Hyderabad (IITH) is a premier engineering college and public research institution located in Sangareddy district, Telangana.",
      imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["JEE"],
      cutoffRank: 1500,
      courses: [
        { name: "B.Tech Computer Science & Engineering", duration: "4 Years", fees: 220000 },
        { name: "B.Tech Electrical Engineering", duration: "4 Years", fees: 220000 },
        { name: "B.Tech Mechanical Engineering", duration: "4 Years", fees: 220000 }
      ],
      reviews: [
        { rating: 5.0, comment: "Top tier campus with state-of-the-art research labs and excellent packages." }
      ]
    },
    {
      name: "IIIT Hyderabad",
      location: "Gachibowli, Hyderabad",
      state: "Telangana",
      fees: 360000,
      rating: 4.9,
      avgPackage: 32.2,
      highestPackage: 102.0,
      placementRate: 98.0,
      description: "International Institute of Information Technology, Hyderabad is a prestigious private deemed university focused on information technology and computer sciences.",
      imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["JEE", "SPEC", "DASA"],
      cutoffRank: 2000,
      courses: [
        { name: "B.Tech Computer Science & Engineering", duration: "4 Years", fees: 360000 },
        { name: "B.Tech Electronics & Communication Engineering", duration: "4 Years", fees: 360000 }
      ],
      reviews: [
        { rating: 5.0, comment: "Undisputed king for coding culture and research opportunities in India." }
      ]
    },
    {
      name: "BITS Pilani Hyderabad",
      location: "Jawahar Nagar, Hyderabad",
      state: "Telangana",
      fees: 540000,
      rating: 4.7,
      avgPackage: 18.5,
      highestPackage: 60.0,
      placementRate: 94.0,
      description: "Birla Institute of Technology & Science, Pilani – Hyderabad Campus is one of the premier technical universities in India, known for its zero attendance policy and academic freedom.",
      imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["BITSAT"],
      cutoffRank: 3000,
      courses: [
        { name: "B.E. Computer Science", duration: "4 Years", fees: 540000 },
        { name: "B.E. Electrical & Electronics", duration: "4 Years", fees: 540000 },
        { name: "B.E. Mechanical Engineering", duration: "4 Years", fees: 540000 }
      ],
      reviews: [
        { rating: 4.5, comment: "No attendance policy gives a lot of time for self development and startup focus." }
      ]
    },
    {
      name: "NIT Warangal",
      location: "Warangal",
      state: "Telangana",
      fees: 150000,
      rating: 4.6,
      avgPackage: 17.3,
      highestPackage: 88.0,
      placementRate: 91.0,
      description: "National Institute of Technology, Warangal is the first in the chain of 31 NITs in India, widely known for its rigorous training and superb placements.",
      imageUrl: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["JEE"],
      cutoffRank: 4000,
      courses: [
        { name: "B.Tech Computer Science & Engineering", duration: "4 Years", fees: 150000 },
        { name: "B.Tech Electronics & Communication", duration: "4 Years", fees: 150000 }
      ],
      reviews: [
        { rating: 4.5, comment: "Warangal has an amazing campus and alumni network that rivals some older IITs." }
      ]
    },
    {
      name: "JNTUH",
      location: "Kukatpally, Hyderabad",
      state: "Telangana",
      fees: 50000,
      rating: 4.2,
      avgPackage: 7.5,
      highestPackage: 44.0,
      placementRate: 85.0,
      description: "Jawaharlal Nehru Technological University, Hyderabad is a premier state public university located in Telangana, recognized for its technological education.",
      imageUrl: "https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["EAMCET", "JEE"],
      cutoffRank: 5000,
      courses: [
        { name: "B.Tech Computer Science & Engineering", duration: "4 Years", fees: 50000 },
        { name: "B.Tech Information Technology", duration: "4 Years", fees: 50000 }
      ],
      reviews: [
        { rating: 4.0, comment: "Very cost-effective top state university. Solid placement support." }
      ]
    },
    {
      name: "Osmania University",
      location: "Amberpet, Hyderabad",
      state: "Telangana",
      fees: 45000,
      rating: 4.1,
      avgPackage: 6.8,
      highestPackage: 38.0,
      placementRate: 80.0,
      description: "Osmania University is a historic state university founded in 1918. Its College of Engineering is highly reputed across the nation.",
      imageUrl: "https://images.unsplash.com/photo-1595853035070-59a39fe84de3?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["EAMCET"],
      cutoffRank: 6000,
      courses: [
        { name: "B.E. Computer Science & Engineering", duration: "4 Years", fees: 45000 },
        { name: "B.E. Electronics & Communication Engineering", duration: "4 Years", fees: 45000 }
      ],
      reviews: [
        { rating: 4.0, comment: "Beautiful heritage campus with rich library and decent local placements." }
      ]
    },
    {
      name: "CBIT",
      location: "Gandipet, Hyderabad",
      state: "Telangana",
      fees: 140000,
      rating: 4.4,
      avgPackage: 9.2,
      highestPackage: 46.0,
      placementRate: 89.0,
      description: "Chaitanya Bharathi Institute of Technology (CBIT) is one of the premier private engineering colleges in Telangana, located near Gandipet.",
      imageUrl: "https://images.unsplash.com/photo-1607013398844-0b85377011d0?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["EAMCET", "JEE"],
      cutoffRank: 8000,
      courses: [
        { name: "B.E. Computer Science & Engineering", duration: "4 Years", fees: 140000 },
        { name: "B.E. Artificial Intelligence & Data Science", duration: "4 Years", fees: 140000 }
      ],
      reviews: [
        { rating: 4.5, comment: "CBIT is a brand in Hyderabad. Excellent placements and vibrant student clubs." }
      ]
    },
    {
      name: "Chaitanya Bharathi Institute of Technology",
      location: "Gandipet, Hyderabad",
      state: "Telangana",
      fees: 140000,
      rating: 4.4,
      avgPackage: 9.2,
      highestPackage: 46.0,
      placementRate: 89.0,
      description: "Chaitanya Bharathi Institute of Technology is a highly sought-after engineering institute situated in Gandipet, Hyderabad, renowned for its academic excellence.",
      imageUrl: "https://images.unsplash.com/photo-1607013398844-0b85377011d0?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["EAMCET", "JEE"],
      cutoffRank: 8000,
      courses: [
        { name: "B.E. Computer Science & Engineering", duration: "4 Years", fees: 140000 },
        { name: "B.E. Information Technology", duration: "4 Years", fees: 140000 }
      ],
      reviews: [
        { rating: 4.3, comment: "Known for its coding culture and placement track record in Hyderabad." }
      ]
    },
    {
      name: "VNRVJIET",
      location: "Bachupally, Hyderabad",
      state: "Telangana",
      fees: 135000,
      rating: 4.3,
      avgPackage: 8.5,
      highestPackage: 48.0,
      placementRate: 91.0,
      description: "Vallurupalli Nageswara Rao Vignana Jyothi Institute of Engineering and Technology (VNRVJIET) is a top private autonomous engineering college in Telangana.",
      imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["EAMCET", "JEE"],
      cutoffRank: 10000,
      courses: [
        { name: "B.Tech Computer Science & Engineering", duration: "4 Years", fees: 135000 },
        { name: "B.Tech Information Technology", duration: "4 Years", fees: 135000 }
      ],
      reviews: [
        { rating: 4.5, comment: "VNR has top class infrastructure, strict curriculum, and highly disciplined labs." }
      ]
    },
    {
      name: "Vasavi College of Engineering",
      location: "Ibrahimbagh, Hyderabad",
      state: "Telangana",
      fees: 130000,
      rating: 4.3,
      avgPackage: 8.2,
      highestPackage: 44.0,
      placementRate: 90.0,
      description: "Vasavi College of Engineering is a highly-ranked private engineering institute affiliated with Osmania University, known for discipline and placements.",
      imageUrl: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["EAMCET"],
      cutoffRank: 9000,
      courses: [
        { name: "B.E. Computer Science & Engineering", duration: "4 Years", fees: 130000 },
        { name: "B.E. Electronics & Communication", duration: "4 Years", fees: 130000 }
      ],
      reviews: [
        { rating: 4.2, comment: "Strict academic rules, but placement readiness program is highly effective." }
      ]
    },
    {
      name: "VIT Vellore",
      location: "Vellore",
      state: "Tamil Nadu",
      fees: 198000,
      rating: 4.4,
      avgPackage: 9.0,
      highestPackage: 102.0,
      placementRate: 93.0,
      description: "Vellore Institute of Technology (VIT) is a renowned private research university located in Vellore, Tamil Nadu. Its massive campus is home to thousands of engineering students.",
      imageUrl: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5c?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["VITEEE", "JEE"],
      cutoffRank: 15000,
      courses: [
        { name: "B.Tech Computer Science & Engineering", duration: "4 Years", fees: 198000 },
        { name: "B.Tech Biotechnology", duration: "4 Years", fees: 176000 }
      ],
      reviews: [
        { rating: 4.0, comment: "Huge campus life, great options for clubs, and mass recruiters ensure everyone gets a job." }
      ]
    },
    {
      name: "SRM University",
      location: "Chennai",
      state: "Tamil Nadu",
      fees: 250000,
      rating: 4.2,
      avgPackage: 7.8,
      highestPackage: 57.0,
      placementRate: 88.0,
      description: "SRM Institute of Science and Technology is a top private university in Chennai, featuring exceptional amenities and international collaborations.",
      imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["SRMJEEE", "JEE"],
      cutoffRank: 20000,
      courses: [
        { name: "B.Tech Computer Science & Engineering", duration: "4 Years", fees: 250000 },
        { name: "B.Tech Mechanical Engineering", duration: "4 Years", fees: 200000 }
      ],
      reviews: [
        { rating: 4.0, comment: "Vibrant campus, amazing fests, and a truly global student crowd." }
      ]
    },
    {
      name: "Amrita University",
      location: "Coimbatore",
      state: "Tamil Nadu",
      fees: 220000,
      rating: 4.3,
      avgPackage: 8.1,
      highestPackage: 56.8,
      placementRate: 90.0,
      description: "Amrita Vishwa Vidyapeetham is a multi-campus, multi-disciplinary research university, consistently ranked among the top private universities in India.",
      imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["AEEE", "JEE"],
      cutoffRank: 18000,
      courses: [
        { name: "B.Tech Computer Science & Engineering", duration: "4 Years", fees: 220000 },
        { name: "B.Tech Aerospace Engineering", duration: "4 Years", fees: 220000 }
      ],
      reviews: [
        { rating: 4.2, comment: "Calm spiritual environment mixed with high academic rigor and good placement cell." }
      ]
    },
    {
      name: "Manipal Institute of Technology",
      location: "Manipal",
      state: "Karnataka",
      fees: 335000,
      rating: 4.5,
      avgPackage: 12.5,
      highestPackage: 54.7,
      placementRate: 92.0,
      description: "Manipal Institute of Technology (MIT) is a constituent institution of Manipal Academy of Higher Education, offering high-class engineering education and excellent student life.",
      imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["MET", "JEE"],
      cutoffRank: 12000,
      courses: [
        { name: "B.Tech Computer Science & Engineering", duration: "4 Years", fees: 335000 },
        { name: "B.Tech Aeronautical Engineering", duration: "4 Years", fees: 310000 }
      ],
      reviews: [
        { rating: 4.6, comment: "Student culture is top-notch, infrastructure is outstanding, and packages are highly competitive." }
      ]
    },
    {
      name: "PES University",
      location: "Bangalore",
      state: "Karnataka",
      fees: 380000,
      rating: 4.4,
      avgPackage: 11.2,
      highestPackage: 62.0,
      placementRate: 93.0,
      description: "PES University is one of the leading teaching and research universities in Bangalore, offering a heavily industry-focused engineering curriculum.",
      imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["KCET", "PESSAT", "JEE"],
      cutoffRank: 6000,
      courses: [
        { name: "B.Tech Computer Science & Engineering", duration: "4 Years", fees: 380000 },
        { name: "B.Tech Electronics & Communication", duration: "4 Years", fees: 360000 }
      ],
      reviews: [
        { rating: 4.3, comment: "Tough academic schedules but the proximity to Bangalore IT hubs gets amazing placement drives." }
      ]
    },
    {
      name: "RV College of Engineering",
      location: "Bangalore",
      state: "Karnataka",
      fees: 250000,
      rating: 4.6,
      avgPackage: 15.0,
      highestPackage: 62.0,
      placementRate: 95.0,
      description: "Rashtreeya Vidyalaya College of Engineering (RVCE) is a self-financing engineering institution, widely considered the best engineering college in Karnataka after NITK.",
      imageUrl: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["KCET", "COMEDK", "JEE"],
      cutoffRank: 5000,
      courses: [
        { name: "B.E. Computer Science & Engineering", duration: "4 Years", fees: 250000 },
        { name: "B.E. Information Science & Engineering", duration: "4 Years", fees: 250000 }
      ],
      reviews: [
        { rating: 4.7, comment: "Top class private engineering college in Bangalore. Unbeatable placement stats." }
      ]
    },
    {
      name: "MS Ramaiah Institute of Technology",
      location: "Bangalore",
      state: "Karnataka",
      fees: 220000,
      rating: 4.3,
      avgPackage: 9.8,
      highestPackage: 50.0,
      placementRate: 91.0,
      description: "Ramaiah Institute of Technology (MSRIT) is an autonomous private engineering college affiliated with VTU, located in the heart of Bangalore.",
      imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["KCET", "COMEDK"],
      cutoffRank: 8000,
      courses: [
        { name: "B.E. Computer Science & Engineering", duration: "4 Years", fees: 220000 },
        { name: "B.E. Biotechnology", duration: "4 Years", fees: 190000 }
      ],
      reviews: [
        { rating: 4.4, comment: "Amazing location in central Bangalore, very friendly senior community, and solid placements." }
      ]
    },
    {
      name: "BMS College of Engineering",
      location: "Bangalore",
      state: "Karnataka",
      fees: 210000,
      rating: 4.4,
      avgPackage: 10.5,
      highestPackage: 50.0,
      placementRate: 92.5,
      description: "B.M.S. College of Engineering is the first private sector initiative in engineering education in India, established in 1946. Located in Basavanagudi.",
      imageUrl: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["KCET", "COMEDK"],
      cutoffRank: 9000,
      courses: [
        { name: "B.E. Computer Science & Engineering", duration: "4 Years", fees: 210000 },
        { name: "B.E. Electrical & Electronics Engineering", duration: "4 Years", fees: 210000 }
      ],
      reviews: [
        { rating: 4.5, comment: "Historic college with beautiful architecture, active cultural activities, and high average package." }
      ]
    },
    {
      name: "KL University",
      location: "Guntur",
      state: "Andhra Pradesh",
      fees: 260000,
      rating: 4.2,
      avgPackage: 7.2,
      highestPackage: 44.0,
      placementRate: 95.0,
      description: "Koneru Lakshmaiah Education Foundation is a deemed university in Vaddeswaram, Guntur district, AP. It is highly valued for training and high employment rates.",
      imageUrl: "https://images.unsplash.com/photo-1595853035070-59a39fe84de3?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["KLEEE", "JEE", "AP-EAPCET"],
      cutoffRank: 25000,
      courses: [
        { name: "B.Tech Computer Science & Engineering", duration: "4 Years", fees: 260000 },
        { name: "B.Tech Electronics & Computer Engineering", duration: "4 Years", fees: 240000 }
      ],
      reviews: [
        { rating: 4.0, comment: "Focuses heavily on CRT (Campus Recruitment Training) ensuring high numbers of job selections." }
      ]
    },
    {
      name: "GITAM University",
      location: "Visakhapatnam",
      state: "Andhra Pradesh",
      fees: 280000,
      rating: 4.1,
      avgPackage: 6.9,
      highestPackage: 42.0,
      placementRate: 85.0,
      description: "Gandhi Institute of Technology and Management (GITAM) is a prestigious private deemed university with campuses in Vizag, Hyderabad, and Bangalore.",
      imageUrl: "https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?w=600&auto=format&fit=crop&q=60",
      examsAccepted: ["GAT", "JEE", "AP-EAPCET"],
      cutoffRank: 30000,
      courses: [
        { name: "B.Tech Computer Science & Engineering", duration: "4 Years", fees: 280000 },
        { name: "B.Tech Civil Engineering", duration: "4 Years", fees: 230000 }
      ],
      reviews: [
        { rating: 4.0, comment: "The beach road campus in Vizag is gorgeous. Decent infrastructure and amenities." }
      ]
    }
  ];

  // 4. Insert College Data
  for (const c of collegesData) {
    const { courses, reviews, ...collegeFields } = c;

    const college = await prisma.college.create({
      data: {
        ...collegeFields,
      },
    });

    console.log(`Created college: ${college.name}`);

    // Create related courses
    for (const crs of courses) {
      await prisma.course.create({
        data: {
          name: crs.name,
          duration: crs.duration,
          fees: crs.fees,
          collegeId: college.id,
        },
      });
    }

    // Create related reviews
    for (const rev of reviews) {
      await prisma.review.create({
        data: {
          rating: rev.rating,
          comment: rev.comment,
          userId: testUser.id, // linked to Arun Kumar
          collegeId: college.id,
        },
      });
    }
  }

  console.log("Seeding completed successfully.");
}

main()
  .catch((e) => {
    console.error("Error seeding data:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
