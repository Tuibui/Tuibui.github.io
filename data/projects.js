/*
 * PORTFOLIO DATA FILE
 * -------------------
 * This is the only file you need to edit to change the site content.
 *
 * Bilingual text: any text field can be a plain string (same in both
 * languages) or { en: "...", th: "..." }.
 *
 * GitHub Pages cannot list folders, so every file you drop into
 * media/images, media/videos or source must also be listed here.
 * Paths are relative to the site root, e.g. "media/images/foo/shot.png".
 */
window.PORTFOLIO = {
  owner: {
    // TODO: replace the th value with your name in Thai script
    name: { en: "Metasit Sodsup", th: "Metasit Sodsup" },

    // Put your photo at media/images/profile.jpg and change this path
    photo: "media/images/profile.jpg",

    // Home page headline (line2 optional) and intro paragraphs
    hero: {
      line1: { en: "About Me", th: "เกี่ยวกับฉัน" },
      line2: "",   // optional second line
      intro: {
        en: [
          "Mechatronics Engineering student with hands-on experience in electrical design, " +
          "mechanical design, and embedded systems, developed through extracurricular projects and competitions.",
          "Seeking a position as an R&D Engineer, with a focus on hardware development, testing, and system integration."
        ],
        th: [
          "นักศึกษาวิศวกรรมเมคคาทรอนิกส์ที่มีประสบการณ์ลงมือทำจริงด้านการออกแบบวงจรไฟฟ้า " +
          "การออกแบบเครื่องกล และระบบสมองกลฝังตัว จากโปรเจกต์นอกหลักสูตรและการแข่งขัน",
          "กำลังมองหางานในตำแหน่ง R&D Engineer โดยเน้นการพัฒนาฮาร์ดแวร์ การทดสอบ และการรวมระบบ"
        ]
      },
      // Short facts shown under the intro; skills follow the resume's Technical Skills
      facts: [
        { label: { en: "Education", th: "การศึกษา" },
          value: { en: "KOSEN-KMITL, Mechatronics Engineering", th: "KOSEN-KMITL วิศวกรรมเมคคาทรอนิกส์" } },
        { label: { en: "CAD", th: "CAD" },
          value: "Altium Designer, SOLIDWORKS" },
        { label: { en: "Embedded", th: "ระบบฝังตัว" },
          value: "Arduino, ESP32, Raspberry Pi, NVIDIA Jetson" },
        { label: { en: "Programming", th: "การเขียนโปรแกรม" },
          value: "Python, C++, PLC Ladder Logic (GX Works3)" },
        { label: { en: "Robotics", th: "หุ่นยนต์" },
          value: "ROS 2, Gazebo, Nav2" },
        { label: { en: "OS", th: "ระบบปฏิบัติการ" },
          value: "Windows, Linux (Ubuntu)" }
      ],
      buttons: []   // e.g. { label: "GitHub", url: "https://github.com/Tuibui" }
    },

    // Icons in the top right. icon = any Font Awesome 6 class (fontawesome.com/icons)
    // TODO: fill in your real links
    socials: [
      { label: "GitHub",   icon: "fa-brands fa-github",      url: "https://github.com/Tuibui" },
      { label: "LinkedIn", icon: "fa-brands fa-linkedin-in", url: "https://www.linkedin.com/in/yourname" },
      { label: "Email",    icon: "fa-solid fa-envelope",     url: "mailto:you@example.com" }
    ]
  },

  // Newest first. Each block is one project; separate blocks with a comma.
  projects: [
    {
      id: "stm32-imu-board",
      title: { en: "STM32F411 IMU Board", th: "บอร์ด IMU ด้วย STM32F411" },
      year: "2026",
      role: {
        en: "Side project (self-study): schematic capture and two-layer PCB layout in Altium Designer",
        th: "โปรเจกต์ส่วนตัว (ศึกษาด้วยตนเอง): ออกแบบวงจรและวาง PCB สองชั้นใน Altium Designer"
      },
      status: { en: "Schematic and PCB layout designed", th: "ออกแบบวงจรและ PCB แล้ว" },
      stack: ["Altium Designer", "STM32F411", "MPU-6050", "USB", "SWD"],
      cover: "media/images/stm32-imu-board/pcb-render.png",
      summary: {
        en: "A self-study board that pairs an STM32F411 microcontroller with an MPU-6050 motion sensor, powered and connected over USB.",
        th: "บอร์ดที่ออกแบบเพื่อศึกษาด้วยตนเอง ใช้ไมโครคอนโทรลเลอร์ STM32F411 ร่วมกับเซนเซอร์วัดการเคลื่อนไหว MPU-6050 จ่ายไฟและเชื่อมต่อผ่าน USB"
      },
      description: {
        en: [
          "I designed this board on my own to learn STM32 hardware design and PCB layout in Altium Designer, from schematic to a routed two-layer board.",
          "An STM32F411CEU6 runs from a 24 MHz crystal. USB data lines go straight to the MCU's USB pins (PA11/PA12), and 5 V from USB passes through a ferrite bead to an AMS1117-3.3 regulator that supplies the 3.3 V rail, with a power LED.",
          "The MPU-6050 accelerometer and gyroscope connects over I²C (PB6/PB7) with 2.2 kΩ pull-up resistors, and its interrupt line goes to PB8.",
          "A TC2030 Tag-Connect footprint provides SWD programming and debugging (SWDIO, SWCLK, SWO, NRST). BOOT0 and NRST have their own resistor networks, a 6-pin JST-GH connector breaks out PA4–PA7, and a second LED is available as a status indicator for firmware."
        ],
        th: [
          "ออกแบบบอร์ดนี้ด้วยตนเองเพื่อศึกษาการออกแบบฮาร์ดแวร์ STM32 และการวาง PCB ใน Altium Designer ตั้งแต่เขียนวงจรจนถึงเดินลายบอร์ดสองชั้น",
          "ใช้ STM32F411CEU6 กับคริสตัล 24 MHz สายข้อมูล USB ต่อเข้าขา USB ของไมโครคอนโทรลเลอร์ (PA11/PA12) โดยตรง ไฟ 5 V จาก USB ผ่าน ferrite bead ไปยังเรกูเลเตอร์ AMS1117-3.3 เพื่อจ่ายไฟ 3.3 V พร้อม LED แสดงสถานะไฟ",
          "เซนเซอร์ความเร่งและไจโรสโคป MPU-6050 เชื่อมต่อผ่าน I²C (PB6/PB7) พร้อมตัวต้านทาน pull-up 2.2 kΩ และต่อสัญญาณ interrupt เข้าขา PB8",
          "มี footprint ของ TC2030 Tag-Connect สำหรับเขียนโปรแกรมและดีบักผ่าน SWD (SWDIO, SWCLK, SWO, NRST) ขา BOOT0 และ NRST มีวงจรตัวต้านทานของตัวเอง คอนเนกเตอร์ JST-GH 6 ขาต่อขา PA4–PA7 ออกมาใช้งาน และมี LED อีกดวงไว้แสดงสถานะจากเฟิร์มแวร์"
        ]
      },
      repo: "",
      demo: "",
      images: [
        { src: "media/images/stm32-imu-board/pcb-render.png",
          caption: { en: "3D view of the PCB in Altium Designer", th: "ภาพ 3 มิติของ PCB ใน Altium Designer" } },
        { src: "media/images/stm32-imu-board/pcb-layout.png",
          caption: { en: "Two-layer routing: top copper in red, bottom copper in blue", th: "การเดินลายสองชั้น ทองแดงด้านบนสีแดง ด้านล่างสีน้ำเงิน" } },
        { src: "media/images/stm32-imu-board/schematic.png",
          caption: { en: "Schematic: USB and 3.3 V supply, MPU-6050, STM32F411", th: "วงจร: USB และภาคจ่ายไฟ 3.3 V, MPU-6050, STM32F411" } }
      ],
      videos: [],
      source: []
    },

    {
      id: "esp32-motor-controller",
      title: { en: "ESP32 DC Motor Controller", th: "บอร์ดควบคุมมอเตอร์ DC ด้วย ESP32" },
      year: { en: "Nov 2026", th: "พ.ย. 2569" },
      role: {
        en: "Side project (self-study): schematic, PCB layout and design-rule verification in KiCad",
        th: "โปรเจกต์ส่วนตัว (ศึกษาด้วยตนเอง): ออกแบบวงจร วางอุปกรณ์ เดินลาย PCB และตรวจสอบกฎการออกแบบใน KiCad"
      },
      status: { en: "PCB layout complete; prototype testing pending", th: "ออกแบบ PCB เสร็จแล้ว รอผลิตและทดสอบต้นแบบ" },
      stack: ["KiCad", "ESP32", "DRV8871", "USB-C", "CP2102N"],
      cover: "media/images/esp32-motor-controller/pcb-render.webp",
      summary: {
        en: "A 100 × 80 mm, two-layer PCB for a 12 V brushed DC motor, with an ESP32, a nominal 2 A current limit and USB-C programming.",
        th: "PCB สองชั้นขนาด 100 × 80 มม. สำหรับมอเตอร์ DC แบบแปรงถ่าน 12 V ใช้ ESP32 ตั้งขีดจำกัดกระแสประมาณ 2 A และเขียนโปรแกรมผ่าน USB-C"
      },
      description: {
        en: [
          "I designed this board on my own as a self-study project. It combines an ESP32-WROOM-32 with a DRV8871 H-bridge for bidirectional motor control. A 32.4 kΩ resistor sets a nominal current-chopping threshold of about 1.98 A; it is not a strict 2.00 A ceiling.",
          "The power section converts 12 V to 5 V with an LM2596 buck converter, then to 3.3 V with an LD1117 regulator. The layout includes wide motor-current paths, ground pours, thermal vias and four M3 mounting holes. The ESP32 antenna extends beyond the board edge.",
          "A CP2102N USB-to-UART bridge provides firmware upload and Serial Monitor access through USB-C. A two-transistor DTR/RTS circuit supports automatic bootloader entry, alongside manual BOOT/RESET buttons and a backup UART header. USB-C carries data only; the board still requires a 12 V supply.",
          "KiCad ERC and PCB DRC pass with zero violations, zero unconnected items and zero schematic mismatches. The schematic, layout and fabrication outputs are available below. The board has not yet been manufactured or tested; continuous 2 A operation still needs prototype and temperature testing."
        ],
        th: [
          "ออกแบบบอร์ดนี้ด้วยตนเองเป็นโปรเจกต์ศึกษาส่วนตัว ใช้ ESP32-WROOM-32 ร่วมกับ H-bridge รุ่น DRV8871 เพื่อควบคุมทิศทางมอเตอร์ ตัวต้านทาน 32.4 kΩ กำหนดจุดเริ่มจำกัดกระแสที่ประมาณ 1.98 A ตามค่าพิกัด ซึ่งไม่ใช่การรับประกันว่ากระแสจะไม่เกิน 2.00 A",
          "ภาคจ่ายไฟลดแรงดัน 12 V เป็น 5 V ด้วย LM2596 และลดต่อเป็น 3.3 V ด้วย LD1117 ออกแบบลายทองแดงสำหรับกระแสมอเตอร์ พื้นที่กราวด์และรู via สำหรับระบายความร้อน พร้อมรูยึด M3 สี่จุด โดยวางส่วนเสาอากาศของ ESP32 ให้ยื่นพ้นขอบบอร์ด",
          "ใช้ CP2102N แปลง USB เป็น UART เพื่ออัปโหลดโปรแกรมและดู Serial Monitor ผ่าน USB-C พร้อมวงจรทรานซิสเตอร์สองตัวที่ใช้ DTR/RTS เข้าโหมดอัปโหลดอัตโนมัติ มีปุ่ม BOOT/RESET และขา UART สำรอง โดย USB-C ใช้รับส่งข้อมูลเท่านั้น บอร์ดยังต้องจ่ายไฟ 12 V แยก",
          "ผ่านการตรวจ ERC และ DRC ใน KiCad โดยไม่พบข้อผิดพลาด สายที่ยังไม่เชื่อมต่อ หรือการเชื่อมต่อที่ไม่ตรงกับ schematic ดาวน์โหลดวงจร PCB และไฟล์ผลิตได้ด้านล่าง ขณะนี้ยังไม่ได้ผลิตหรือทดสอบฮาร์ดแวร์ จึงต้องทดสอบต้นแบบและอุณหภูมิก่อนใช้งานที่กระแส 2 A ต่อเนื่อง"
        ]
      },
      repo: "",
      demo: "",
      downloads: [
        { label: { en: "KiCad project", th: "ไฟล์โครงการ KiCad" }, url: "source/esp32-motor-controller/kicad-project.zip" },
        { label: { en: "Gerber files", th: "ไฟล์ผลิต Gerber" }, url: "source/esp32-motor-controller/gerbers.zip" },
        { label: { en: "Schematic PDF", th: "วงจร PDF" }, url: "source/esp32-motor-controller/schematic.pdf" }
      ],
      images: [
        { src: "media/images/esp32-motor-controller/pcb-render.webp",
          caption: { en: "3D render of the completed PCB layout; hardware has not yet been built", th: "ภาพเรนเดอร์ 3 มิติของ PCB ที่ออกแบบเสร็จแล้ว ยังไม่ได้ผลิตฮาร์ดแวร์" } },
        { src: "media/images/esp32-motor-controller/pcb-layout.webp",
          caption: { en: "Routed front copper, ground fill and component references", th: "ลายทองแดงด้านหน้า พื้นที่กราวด์ และหมายเลขอ้างอิงอุปกรณ์" } },
        { src: "media/images/esp32-motor-controller/schematic.svg",
          caption: { en: "Complete schematic, including USB-C, auto-boot, power regulation and the motor driver", th: "วงจรทั้งหมด รวม USB-C วงจรเข้าโหมดอัปโหลด ภาคจ่ายไฟ และวงจรขับมอเตอร์" } }
      ],
      videos: [],
      sourceLabel: { en: "Design notes", th: "บันทึกการออกแบบ" },
      source: [
        { path: "source/esp32-motor-controller/README.md" }
      ]
    },

    {
      id: "naprock-procon-2026",
      title: { en: "18th NAPROCK ProCon — 12-DOF Quadruped", th: "18th NAPROCK ProCon — หุ่นยนต์สี่ขา 12 DOF" },
      year: "Oct 2026",
      role: {
        en: "Team member: Python and ROS 2/C++ motion control, kinematics, gait and posture control",
        th: "สมาชิกทีม: พัฒนาระบบควบคุมการเคลื่อนไหวด้วย Python และ ROS 2/C++ รวมถึงจลนศาสตร์ การเดิน และการควบคุมท่าทาง"
      },
      status: { en: "Special Prize", th: "รางวัลพิเศษ (Special Prize)" },
      stack: ["Python", "ROS 2", "C++", "Kinematics", "Gait Control"],
      cover: "media/images/naprock-procon-2026/photo-01.jpg",
      summary: {
        en: "Special Prize at the 18th NAPROCK ProCon in Takamatsu, Japan. Programmed motion control for a 12-DOF quadruped.",
        th: "รางวัลพิเศษจากการแข่งขัน 18th NAPROCK ProCon ที่ทาคามัตสึ ประเทศญี่ปุ่น พัฒนาระบบควบคุมการเคลื่อนไหวของหุ่นยนต์สี่ขา 12 DOF"
      },
      description: {
        en: [
          "Our team received a Special Prize at the 18th NAPROCK International Programming Contest (ProCon) in Takamatsu, Japan, in October 2026.",
          "As a team member, I programmed Python and ROS 2/C++ motion control for a 12-DOF quadruped, including kinematics, gait and posture control."
        ],
        th: [
          "ทีมได้รับรางวัลพิเศษ (Special Prize) ในการแข่งขัน 18th NAPROCK International Programming Contest (ProCon) ที่เมืองทาคามัตสึ ประเทศญี่ปุ่น ในเดือนตุลาคม 2026",
          "ในฐานะสมาชิกทีม รับผิดชอบการเขียนโปรแกรมควบคุมการเคลื่อนไหวของหุ่นยนต์สี่ขา 12 DOF ด้วย Python และ ROS 2/C++ ครอบคลุมจลนศาสตร์ การเดิน และการควบคุมท่าทาง"
        ]
      },
      repo: "https://github.com/Tuibui/pkun",
      demo: "",
      images: [
        { src: "media/images/naprock-procon-2026/photo-01.jpg",
          caption: { en: "Quadruped demonstration at the NAPROCK ProCon booth", th: "สาธิตหุ่นยนต์สี่ขาที่บูธ NAPROCK ProCon" } },
        { src: "media/images/naprock-procon-2026/photo-02.jpg",
          caption: { en: "18th NAPROCK ProCon Special Prize certificate", th: "ประกาศนียบัตรรางวัลพิเศษ 18th NAPROCK ProCon" } },
        { src: "media/images/naprock-procon-2026/photo-03.jpg",
          caption: { en: "Quadruped hardware and programming setup", th: "ฮาร์ดแวร์หุ่นยนต์สี่ขาและชุดเขียนโปรแกรม" } },
        { src: "media/images/naprock-procon-2026/photo-04.jpg",
          caption: { en: "Motion control development and testing", th: "พัฒนาและทดสอบระบบควบคุมการเคลื่อนไหว" } },
        { src: "media/images/naprock-procon-2026/photo-05.jpg",
          caption: { en: "Presenting the project at NAPROCK ProCon", th: "นำเสนอโปรเจกต์ที่ NAPROCK ProCon" } },
        { src: "media/images/naprock-procon-2026/photo-06.jpg",
          caption: { en: "The team with the Special Prize certificate", th: "ทีมพร้อมประกาศนียบัตรรางวัลพิเศษ" } },
        { src: "media/images/naprock-procon-2026/photo-07.jpg",
          caption: { en: "Team members at the contest auditorium", th: "สมาชิกทีมในหอประชุมการแข่งขัน" } }
      ],
      videos: [
        { src: "media/videos/naprock-procon-2026-demo-01.mp4",
          poster: "media/images/naprock-procon-2026/video-poster-01.jpg",
          caption: { en: "Quadruped motion demonstration 1", th: "สาธิตการเคลื่อนไหวของหุ่นยนต์สี่ขา 1" } },
        { src: "media/videos/naprock-procon-2026-demo-02.mp4",
          poster: "media/images/naprock-procon-2026/video-poster-02.jpg",
          caption: { en: "Quadruped motion demonstration 2", th: "สาธิตการเคลื่อนไหวของหุ่นยนต์สี่ขา 2" } },
        { src: "media/videos/naprock-procon-2026-demo-03.mp4",
          poster: "media/images/naprock-procon-2026/video-poster-03.jpg",
          caption: { en: "Quadruped motion demonstration 3", th: "สาธิตการเคลื่อนไหวของหุ่นยนต์สี่ขา 3" } }
      ],
      source: []
    },

    {
      id: "sunscope-3d",
      title: "SunScope 3D",
      year: "2026",
      role: {
        en: "Backend developer: 3D roof model pipeline, solar and ROI calculations",
        th: "นักพัฒนาฝั่ง Backend: แปลงโมเดลหลังคา 3 มิติ และระบบคำนวณพลังงานและความคุ้มค่า"
      },
      status: { en: "Special Prize, 4th of 17 teams", th: "รางวัลพิเศษ อันดับ 4 จาก 17 ทีม" },
      stack: ["Python", "pvlib", "Flask", "CesiumJS", "Google 3D Tiles"],
      cover: "media/images/sunscope-3d/photo-01.jpg",
      summary: {
        en: "Rooftop solar ROI platform on photorealistic 3D maps. I built the backend: 3D roof models and all solar and ROI calculations.",
        th: "แพลตฟอร์มคำนวณความคุ้มค่าโซลาร์รูฟท็อปบนแผนที่ 3 มิติ รับผิดชอบฝั่ง Backend ทั้งการสร้างโมเดลหลังคา 3 มิติและการคำนวณทั้งหมด"
      },
      description: {
        en: [
          "SunScope 3D is a web platform for estimating the return on investment of rooftop solar panels. " +
          "The user finds their building on Google Photorealistic 3D Tiles, marks the roof on the 3D map " +
          "and places solar panels on it.",
          "I was responsible for the backend. I built the step that takes the roof geometry captured from " +
          "the Cesium 3D map and converts it into a clean local 3D model of the roof, so panels can be " +
          "placed and analysed on real roof surfaces.",
          "I also wrote all of the calculations in Python. Using pvlib, the system fetches solar data for " +
          "the building's location, models how much electricity the panels will produce, and turns that into " +
          "annual savings, the payback period and the long-term return on investment.",
          "We presented SunScope 3D at the 17th NAPROCK International Programming Contest (ProCon 2026) " +
          "in Hanoi, Vietnam, and received a Special Prize, ranking 4th out of 17 teams."
        ],
        th: [
          "SunScope 3D เป็นแพลตฟอร์มเว็บสำหรับประเมินความคุ้มค่าการลงทุนติดตั้งแผงโซลาร์บนหลังคา " +
          "ผู้ใช้ค้นหาอาคารของตนบน Google Photorealistic 3D Tiles กำหนดหลังคาบนแผนที่ 3 มิติ แล้ววางแผงโซลาร์",
          "รับผิดชอบงานฝั่ง Backend โดยพัฒนาขั้นตอนที่นำข้อมูลรูปทรงหลังคาจากแผนที่ 3 มิติของ Cesium " +
          "มาแปลงเป็นโมเดลหลังคา 3 มิติแบบ local เพื่อให้วางและวิเคราะห์แผงโซลาร์บนพื้นผิวหลังคาจริงได้",
          "และเขียนส่วนการคำนวณทั้งหมดด้วย Python โดยใช้ pvlib ดึงข้อมูลแสงอาทิตย์ตามตำแหน่งของอาคาร " +
          "คำนวณพลังงานไฟฟ้าที่แผงผลิตได้ แล้วแปลงเป็นค่าไฟที่ประหยัดได้ต่อปี ระยะเวลาคืนทุน และผลตอบแทนการลงทุนระยะยาว",
          "ทีมได้นำเสนอ SunScope 3D ในการแข่งขัน 17th NAPROCK International Programming Contest " +
          "(ProCon 2026) ที่กรุงฮานอย ประเทศเวียดนาม และได้รับรางวัลพิเศษ (Special Prize) อันดับที่ 4 จาก 17 ทีม"
        ]
      },
      repo: "https://github.com/Tuibui/solar_roi",
      demo: "",

      images: [
        { src: "media/images/sunscope-3d/photo-01.jpg",
          caption: { en: "Special Prize award at NAPROCK ProCon 2026, Hanoi", th: "รับรางวัลพิเศษที่ NAPROCK ProCon 2026 ฮานอย" } },
        { src: "media/images/sunscope-3d/photo-02.jpg",
          caption: { en: "Drawing roof faces on Google Photorealistic 3D Tiles", th: "วาดหน้าหลังคาบน Google Photorealistic 3D Tiles" } },
        { src: "media/images/sunscope-3d/photo-03.jpg",
          caption: { en: "Generated 3D roof model with placed solar panels", th: "โมเดลหลังคา 3 มิติที่สร้างขึ้นพร้อมแผงโซลาร์" } },
        { src: "media/images/sunscope-3d/photo-04.jpg",
          caption: { en: "Poster and live demo at the contest booth", th: "โปสเตอร์และการสาธิตที่บูธการแข่งขัน" } }
      ],
      videos: [],
      source: []
    },

    {
      id: "air-purifier-pm25",
      title: { en: "PM2.5 Air Purifier with Closed-Loop Fan Control", th: "เครื่องฟอกอากาศควบคุมความเร็วพัดลมตามค่าฝุ่น PM2.5" },
      year: "2026",
      role: {
        en: "Part-time freelance: 3D-printed housing, ESP32 motor-driver circuit and PID fan control",
        th: "งานฟรีแลนซ์: ออกแบบตัวเครื่องพิมพ์ 3 มิติ วงจรขับมอเตอร์ด้วย ESP32 และระบบควบคุมพัดลมแบบ PID"
      },
      stack: ["ESP32", "PM2.5 Sensor", "Motor Driver", "PID Control", "3D Printing"],
      cover: "media/images/air-purifier-pm25/photo-01.jpg",
      summary: {
        en: "Freelance air purifier: a 3D-printed housing, an ESP32 motor-driver circuit with a PM2.5 sensor, and PID control that sets fan speed from the dust reading.",
        th: "งานฟรีแลนซ์เครื่องฟอกอากาศ ออกแบบตัวเครื่องพิมพ์ 3 มิติ วงจรขับมอเตอร์ด้วย ESP32 พร้อมเซนเซอร์ PM2.5 และระบบควบคุมแบบ PID ที่ปรับความเร็วพัดลมตามค่าฝุ่น"
      },
      description: {
        en: [
          "This was a part-time freelance job. I designed the air purifier's 3D-printed housing, its ESP32-based motor-driver circuit, and the control system that runs the fan.",
          "The octagonal housing is printed in sections. A 12 V, 80 W fan mounts on top, and the base holds the electronics: an ESP32, a motor driver for the fan, a PM2.5 sensor, a switching power supply and lever connectors for power distribution. A 16×2 LCD on the front shows the PM2.5 level and the motor speed.",
          "The ESP32 reads the PM2.5 concentration and drives the fan through the motor driver. A PID controller closes the loop: it compares the measured dust level with the target and adjusts the fan speed, so the fan speeds up when PM2.5 rises and slows down as the air clears."
        ],
        th: [
          "งานนี้เป็นงานฟรีแลนซ์ รับผิดชอบออกแบบตัวเครื่องฟอกอากาศที่พิมพ์ 3 มิติ วงจรขับมอเตอร์ที่ใช้ ESP32 และระบบควบคุมการทำงานของพัดลม",
          "ตัวเครื่องทรงแปดเหลี่ยมพิมพ์แยกเป็นชิ้น ด้านบนติดพัดลม 12 V 80 W ส่วนฐานใส่ชุดอิเล็กทรอนิกส์ ได้แก่ ESP32 โมดูลขับมอเตอร์พัดลม เซนเซอร์ PM2.5 แหล่งจ่ายไฟสวิตชิง และขั้วต่อสายแบบก้านโยกสำหรับแจกจ่ายไฟ ด้านหน้ามีจอ LCD 16×2 แสดงค่าฝุ่น PM2.5 และความเร็วมอเตอร์",
          "ESP32 อ่านค่าความเข้มข้นของ PM2.5 แล้วสั่งพัดลมผ่านโมดูลขับมอเตอร์ โดยใช้ตัวควบคุม PID แบบวงปิด เปรียบเทียบค่าฝุ่นที่วัดได้กับค่าเป้าหมายแล้วปรับความเร็วพัดลม เมื่อค่า PM2.5 สูงขึ้นพัดลมจะหมุนเร็วขึ้น และลดความเร็วลงเมื่ออากาศสะอาดขึ้น"
        ]
      },
      repo: "",
      demo: "",
      images: [
        { src: "media/images/air-purifier-pm25/photo-01.jpg",
          caption: { en: "12 V, 80 W fan mounted on the 3D-printed octagonal housing", th: "พัดลม 12 V 80 W ติดบนตัวเครื่องทรงแปดเหลี่ยมที่พิมพ์ 3 มิติ" } },
        { src: "media/images/air-purifier-pm25/photo-02.jpg",
          caption: { en: "Electronics bay: ESP32, motor driver, PM2.5 sensor, power supply and lever connectors", th: "ช่องอิเล็กทรอนิกส์: ESP32 โมดูลขับมอเตอร์ เซนเซอร์ PM2.5 แหล่งจ่ายไฟ และขั้วต่อสายแบบก้านโยก" } },
        { src: "media/images/air-purifier-pm25/photo-03.jpg",
          caption: { en: "Powered up for testing; the front LCD shows PM2.5 and motor speed", th: "เปิดเครื่องทดสอบ จอ LCD ด้านหน้าแสดงค่าฝุ่น PM2.5 และความเร็วมอเตอร์" } }
      ],
      videos: [],
      source: []
    },

    {
      id: "esp32-sensor-box-build",
      title: { en: "ESP32 Sensor Box: Enclosure, Wiring and Testing", th: "กล่องเซนเซอร์ ESP32: ออกแบบกล่อง เดินสาย และทดสอบ" },
      year: "2026",
      role: {
        en: "Part-time freelance: enclosure design, soldering, wiring, testing and debugging",
        th: "งานฟรีแลนซ์: ออกแบบกล่อง บัดกรี เดินสาย ทดสอบ และดีบัก"
      },
      stack: ["3D Printing", "Soldering", "Wiring", "ESP32", "Testing & Debugging"],
      cover: "media/images/esp32-sensor-box-build/photo-03.jpg",
      summary: {
        en: "Freelance build of an ESP32-based device: I designed the 3D-printed enclosure, then soldered, wired, tested and debugged the assembled unit.",
        th: "งานฟรีแลนซ์ประกอบอุปกรณ์ที่ใช้ ESP32 รับผิดชอบออกแบบกล่องพิมพ์ 3 มิติ บัดกรี เดินสาย ทดสอบ และดีบักเครื่องที่ประกอบเสร็จ"
      },
      description: {
        en: [
          "This was a part-time freelance job. My part covered the physical build: designing the enclosure, soldering, wiring, and then testing and debugging the finished unit.",
          "I designed a 3D-printed hinged enclosure. The base holds the main PCB with the ESP32 board, the power modules and a microSD module; the lid carries an OLED display, two push buttons and an indicator LED.",
          "I soldered the components and modules onto the PCB and wired the lid to the main board, using heat-shrink sleeves and cable ties so the box can open and close without strain on the joints.",
          "After assembly I tested the unit with its external sensor probe connected, then traced and fixed wiring and connection faults until it worked as expected."
        ],
        th: [
          "งานนี้เป็นงานฟรีแลนซ์ ส่วนที่รับผิดชอบคืองานประกอบตัวเครื่อง ได้แก่ ออกแบบกล่อง บัดกรี เดินสาย และทดสอบกับดีบักเครื่องที่ประกอบเสร็จ",
          "ออกแบบกล่องแบบฝาพับที่พิมพ์ด้วยเครื่องพิมพ์ 3 มิติ ฐานกล่องใส่ PCB หลักที่มีบอร์ด ESP32 โมดูลจ่ายไฟ และโมดูล microSD ส่วนฝากล่องติดจอ OLED ปุ่มกดสองปุ่ม และ LED แสดงสถานะ",
          "บัดกรีอุปกรณ์และโมดูลลงบน PCB และเดินสายจากฝากล่องไปยังบอร์ดหลัก ใช้ท่อหดและเคเบิลไทร์จัดสาย เพื่อให้เปิดปิดกล่องได้โดยไม่ดึงจุดบัดกรี",
          "หลังประกอบเสร็จ ทดสอบเครื่องโดยต่อหัววัดเซนเซอร์ภายนอก จากนั้นไล่หาและแก้ปัญหาการเดินสายและจุดเชื่อมต่อจนเครื่องทำงานได้ตามที่ต้องการ"
        ]
      },
      repo: "",
      demo: "",
      images: [
        { src: "media/images/esp32-sensor-box-build/photo-01.jpg",
          caption: { en: "Main PCB before soldering", th: "PCB หลักก่อนบัดกรี" } },
        { src: "media/images/esp32-sensor-box-build/photo-02.jpg",
          caption: { en: "Modules soldered and wired inside the 3D-printed enclosure", th: "โมดูลที่บัดกรีและเดินสายแล้วในกล่องพิมพ์ 3 มิติ" } },
        { src: "media/images/esp32-sensor-box-build/photo-03.jpg",
          caption: { en: "Wiring between the lid and the ESP32 main board, bundled with heat-shrink and cable ties", th: "สายระหว่างฝากล่องกับบอร์ดหลัก ESP32 จัดด้วยท่อหดและเคเบิลไทร์" } },
        { src: "media/images/esp32-sensor-box-build/photo-04.jpg",
          caption: { en: "Testing and debugging with the external sensor probe connected", th: "ทดสอบและดีบักโดยต่อหัววัดเซนเซอร์ภายนอก" } }
      ],
      videos: [],
      source: []
    },

    {
      id: "remote-button-presser",
      title: { en: "Remote Button Pressing Machine", th: "เครื่องกดปุ่มรีโมตอัตโนมัติ" },
      year: "2025",
      role: { en: "Freelance designer and builder (Fastwork)", th: "ฟรีแลนซ์ ออกแบบและสร้างเครื่อง (Fastwork)" },
      status: { en: "Completed, paid 10,000 THB", th: "ส่งมอบแล้ว ได้รับค่าจ้าง 10,000 บาท" },
      stack: ["Cam Mechanism", "Spring Return", "Aluminum Extrusion"],
      cover: "media/images/remote-button-presser/photo-01.jpg",
      summary: {
        en: "Freelance machine that presses remote-control buttons in a set sequence, using a camshaft and spring return.",
        th: "งานฟรีแลนซ์: เครื่องกดปุ่มรีโมตตามลำดับที่กำหนด ด้วยกลไกแคมและสปริงดีดกลับ"
      },
      description: {
        en: [
          "A freelance job taken through the Fastwork platform. The client needed a machine that " +
          "presses the buttons of a remote control automatically in a set sequence, so the same " +
          "button pattern can be repeated reliably without pressing by hand.",
          "I designed the machine around a camshaft. One motor turns a single shaft carrying a row " +
          "of cams, one for each button. Each cam is mounted at a different angle, so as the shaft " +
          "rotates the cams reach their peak one after another and press their buttons in order. " +
          "The sequence and timing come from the cam angles and the shaft speed.",
          "Each presser is returned by a spring, so it lifts off its button as soon as the cam lobe " +
          "passes. This gives a clean press and release for every button without a separate " +
          "actuator for each one, which keeps the machine simple and low-cost.",
          "The frame is built from aluminum extrusion, with custom holders for the shaft and pressers " +
          "and a control box with a start switch on top. I handled the job end to end, from concept " +
          "and mechanical design to assembly and testing."
        ],
        th: [
          "งานฟรีแลนซ์ที่รับผ่านแพลตฟอร์ม Fastwork ลูกค้าต้องการเครื่องที่กดปุ่มรีโมตได้เองอัตโนมัติ " +
          "ตามลำดับที่กำหนด เพื่อให้กดรูปแบบปุ่มเดิมซ้ำได้อย่างแม่นยำโดยไม่ต้องใช้คนกด",
          "ออกแบบเครื่องโดยใช้เพลาลูกเบี้ยว (camshaft) มอเตอร์ตัวเดียวหมุนเพลาที่มีลูกเบี้ยวเรียงกัน " +
          "หนึ่งตัวต่อหนึ่งปุ่ม ลูกเบี้ยวแต่ละตัวติดตั้งในมุมที่ต่างกัน เมื่อเพลาหมุน ลูกเบี้ยวจะดันปุ่ม " +
          "ทีละปุ่มตามลำดับ ลำดับและจังหวะการกดกำหนดได้จากมุมของลูกเบี้ยวและความเร็วรอบของเพลา",
          "ตัวกดแต่ละตัวมีสปริงดีดกลับ เมื่อสันลูกเบี้ยวหมุนผ่านไป ตัวกดจะยกออกจากปุ่มทันที " +
          "ทำให้กดและปล่อยปุ่มได้ชัดเจนโดยไม่ต้องใช้ตัวขับแยกสำหรับแต่ละปุ่ม เครื่องจึงเรียบง่ายและต้นทุนต่ำ",
          "โครงเครื่องทำจากอะลูมิเนียมโปรไฟล์ มีตัวยึดเพลาและตัวกดที่ออกแบบเอง และกล่องควบคุม " +
          "พร้อมสวิตช์เริ่มทำงานด้านบน รับผิดชอบงานทั้งหมดตั้งแต่แนวคิด การออกแบบเครื่องกล " +
          "จนถึงการประกอบและทดสอบ"
        ]
      },
      repo: "",
      demo: "",

      images: [
        { src: "media/images/remote-button-presser/photo-01.jpg",
          caption: { en: "The finished machine: camshaft and button pressers", th: "เครื่องที่สร้างเสร็จ: เพลาลูกเบี้ยวและชุดตัวกดปุ่ม" } },
        { src: "media/images/remote-button-presser/photo-02.jpg",
          caption: { en: "Development and testing setup", th: "ระหว่างพัฒนาและทดสอบเครื่อง" } }
      ],
      videos: [
        { src: "media/videos/remote-button-presser.mp4",
          poster: "media/images/remote-button-presser/photo-01.jpg",
          caption: { en: "The machine running the button sequence", th: "เครื่องกำลังกดปุ่มตามลำดับ" } }
      ],
      source: []
    },

    {
      id: "cansat-rocket-2025",
      title: { en: "Thailand CANSAT-ROCKET Competition 2025", th: "การแข่งขัน Thailand CANSAT-ROCKET 2025" },
      year: "2025",
      role: {
        en: "Team leader; CanSat, rocket and mission mechanics design",
        th: "หัวหน้าทีม, ออกแบบ CanSat จรวด และกลไกภารกิจ"
      },
      status: { en: "Honorable Mention", th: "รางวัลชมเชย" },
      stack: ["CAD", "Flight Simulation", "CFD"],
      cover: "media/images/cansat-rocket-2025/photo-01.jpg",
      summary: {
        en: "Top 32 of 103 teams and an Honorable Mention award for our CanSat and rocket design.",
        th: "ติด 32 ทีมแรกจาก 103 ทีม และได้รับรางวัลชมเชยจากการออกแบบ CanSat และจรวด"
      },
      description: {
        en: [
          "In 2025 I invited several members of our robotics team to join the Thailand CANSAT-ROCKET Competition.",
          "As team leader, I was responsible for the design of the CanSat, the rocket and the mission mechanics.",
          "Our design and concept ranked in the top 32 out of 103 teams and received an Honorable Mention " +
          "award in the selection round."
        ],
        th: [
          "ในปี 2025 ได้ชวนสมาชิกจากทีมหุ่นยนต์หลายคนมาร่วมแข่งขัน Thailand CANSAT-ROCKET Competition",
          "ในฐานะหัวหน้าทีม รับผิดชอบการออกแบบ CanSat จรวด และกลไกสำหรับภารกิจ",
          "แบบและแนวคิดของทีมติดอันดับ 32 ทีมแรกจากทั้งหมด 103 ทีม และได้รับรางวัลชมเชยในรอบคัดเลือก"
        ]
      },
      repo: "",
      demo: "",

      images: [
        { src: "media/images/cansat-rocket-2025/photo-01.jpg",
          caption: { en: "CanSat 3D CAD model", th: "แบบจำลอง 3 มิติของ CanSat" } },
        { src: "media/images/cansat-rocket-2025/photo-02.jpg",
          caption: { en: "Rocket flight simulation and internal layout", th: "การจำลองการบินและการจัดวางภายในจรวด" } },
        { src: "media/images/cansat-rocket-2025/photo-03.jpg",
          caption: { en: "Airflow simulation of the parachute", th: "การจำลองการไหลของอากาศรอบร่มชูชีพ" } },
        { src: "media/images/cansat-rocket-2025/photo-04.jpg",
          caption: { en: "Honorable Mention certificate", th: "เกียรติบัตรรางวัลชมเชย" } }
      ],
      videos: [],
      source: []
    },

    {
      id: "tpa-robot-2024",
      title: { en: "TPA Robot Competition 2024", th: "การแข่งขัน TPA Robot 2024" },
      year: "2024",
      role: { en: "Team leader, mechanical design", th: "หัวหน้าทีม, ออกแบบเครื่องกล" },
      status: { en: "Passed selection round", th: "ผ่านรอบคัดเลือก" },
      stack: ["Mechanical Design"],
      cover: "media/images/tpa-robot-2024/photo-01.jpg",
      summary: {
        en: "Robot competition entry that passed the selection round. Team leader and mechanical designer.",
        th: "ผ่านรอบคัดเลือกการแข่งขันหุ่นยนต์ ในบทบาทหัวหน้าทีมและผู้ออกแบบเครื่องกล"
      },
      description: {
        en: [
          "In 2024 our robotics team took part in the TPA Robot Competition. " +
          "I led the team and was responsible for the robot's mechanical design.",
          "We passed the selection round by demonstrating the robot's movement and basic tasks."
        ],
        th: [
          "ในปี 2024 ทีมหุ่นยนต์ได้เข้าร่วมการแข่งขัน TPA Robot Competition " +
          "โดยรับหน้าที่หัวหน้าทีม และรับผิดชอบงานออกแบบเครื่องกลของหุ่นยนต์",
          "ทีมผ่านรอบคัดเลือกด้วยการสาธิตการเคลื่อนที่และการทำภารกิจพื้นฐานของหุ่นยนต์"
        ]
      },
      repo: "",
      demo: "",

      images: [
        { src: "media/images/tpa-robot-2024/photo-01.jpg",
          caption: { en: "The team with the robot", th: "ทีมกับหุ่นยนต์" } },
        { src: "media/images/tpa-robot-2024/photo-02.jpg",
          caption: { en: "Robot frame, drives and control box", th: "โครงหุ่นยนต์ ชุดขับเคลื่อน และกล่องควบคุม" } },
        { src: "media/images/tpa-robot-2024/photo-03.jpg",
          caption: { en: "Match at TPA Robot 2024", th: "การแข่งขันในสนาม TPA Robot 2024" } }
      ],
      videos: [],
      source: []
    },

    {
      id: "kosen-robocon-2023",
      title: "KOSEN ROBOCON 2023",
      year: "2023",
      role: { en: "Team leader, mechanical design", th: "หัวหน้าทีม, ออกแบบเครื่องกล" },
      status: { en: "Completed", th: "เสร็จสิ้น" },
      stack: ["Mechanical Design"],
      cover: "media/images/kosen-robocon-2023/photo-01.jpg",
      summary: {
        en: "Online robot competition with Sendai KOSEN. Team leader and mechanical designer.",
        th: "การแข่งขันหุ่นยนต์ออนไลน์ร่วมกับ Sendai KOSEN ในบทบาทหัวหน้าทีมและผู้ออกแบบเครื่องกล"
      },
      description: {
        en: [
          "In 2023 I formed a team to take part in KOSEN ROBOCON, an online competition held " +
          "together with Sendai KOSEN. I led the team and was responsible for the robot's mechanical design.",
          "During the event we exchanged many ideas and discussed design approaches with the Sendai KOSEN team.",
          "Our robot achieved the event objectives, and we built a strong relationship with " +
          "the Sendai KOSEN robotics team."
        ],
        th: [
          "ในปี 2023 ได้รวมทีมเข้าร่วมการแข่งขัน KOSEN ROBOCON ซึ่งเป็นการแข่งขันออนไลน์ร่วมกับ " +
          "Sendai KOSEN โดยรับหน้าที่หัวหน้าทีม และรับผิดชอบงานออกแบบเครื่องกลของหุ่นยนต์",
          "ระหว่างการแข่งขัน ทีมได้แลกเปลี่ยนความคิดและพูดคุยเรื่องการออกแบบกับทีมจาก Sendai KOSEN อย่างใกล้ชิด",
          "สุดท้ายหุ่นยนต์ของทีมทำภารกิจได้ตามเป้าหมายของการแข่งขัน " +
          "และยังได้สร้างความสัมพันธ์ที่ดีกับทีมหุ่นยนต์ของ Sendai KOSEN"
        ]
      },
      repo: "",
      demo: "",

      images: [
        { src: "media/images/kosen-robocon-2023/photo-01.jpg",
          caption: { en: "The finished robot", th: "หุ่นยนต์ที่สร้างเสร็จ" } },
        { src: "media/images/kosen-robocon-2023/photo-02.jpg",
          caption: { en: "Assembling the tracked drive", th: "ประกอบชุดขับเคลื่อนแบบตีนตะขาบ" } },
        { src: "media/images/kosen-robocon-2023/photo-03.jpg",
          caption: { en: "Robot during build and wiring", th: "หุ่นยนต์ระหว่างการสร้างและเดินสายไฟ" } },
        { src: "media/images/kosen-robocon-2023/photo-04.jpg",
          caption: { en: "Operating the robot on the field", th: "บังคับหุ่นยนต์ในสนาม" } },
        { src: "media/images/kosen-robocon-2023/photo-05.jpg",
          caption: { en: "Participants with their certificates", th: "ผู้เข้าร่วมพร้อมเกียรติบัตร" } },
        { src: "media/images/kosen-robocon-2023/photo-06.jpg",
          caption: { en: "Certificate of participation", th: "เกียรติบัตรการเข้าร่วมการแข่งขัน" } }
      ],
      videos: [
        { src: "media/videos/kosen-robocon-2023.mp4",
          poster: "media/images/kosen-robocon-2023/video-poster.jpg",
          caption: { en: "Robot run on the competition field", th: "หุ่นยนต์ทำงานในสนามแข่งขัน" } }
      ],
      source: []
    },

    {
      id: "indoor-flying-robot-2022",     // used in the URL: project.html?id=indoor-flying-robot-2022
      title: { en: "Indoor Flying Robot Contest 2022", th: "การแข่งขันหุ่นยนต์บินในอาคาร 2022" },
      year: "2022",
      role: { en: "Team assistant, 2D laser cutting", th: "ผู้ช่วยทีม, งานตัดเลเซอร์ 2 มิติ" },
      status: { en: "Completed", th: "เสร็จสิ้น" },
      stack: ["2D Laser Cutting"],
      cover: "media/images/indoor-flying-robot-2022/photo-01.jpg",   // card image; defaults to first image
      summary: {
        en: "18th All Japan Student Indoor Flying Robot Contest, online session for Thai KOSEN.",
        th: "การแข่งขัน 18th All Japan Student Indoor Flying Robot Contest รอบออนไลน์สำหรับ KOSEN ประเทศไทย"
      },
      description: {
        en: [
          "In 2022 I took part in the 18th All Japan Student Indoor Flying Robot Contest, " +
          "joining through the online session for Thai KOSEN students.",
          "I served as team assistant and was responsible for 2D laser cutting of the aircraft parts."
        ],
        th: [
          "ในปี 2022 ได้เข้าร่วมการแข่งขัน 18th All Japan Student Indoor Flying Robot Contest " +
          "ในรอบออนไลน์สำหรับนักศึกษา KOSEN ประเทศไทย",
          "รับหน้าที่ผู้ช่วยทีม และรับผิดชอบงานตัดชิ้นส่วนเครื่องบินด้วยเครื่องตัดเลเซอร์ 2 มิติ"
        ]
      },
      repo: "",                            // optional link, e.g. GitHub
      demo: "",                            // optional link

      // Images: png, jpg, gif, svg, webp
      images: [
        { src: "media/images/indoor-flying-robot-2022/photo-01.jpg",
          caption: { en: "The finished aircraft", th: "เครื่องบินที่สร้างเสร็จ" } },
        { src: "media/images/indoor-flying-robot-2022/photo-02.jpg",
          caption: { en: "2D laser cutting the frame parts", th: "ตัดชิ้นส่วนโครงด้วยเลเซอร์ 2 มิติ" } },
        { src: "media/images/indoor-flying-robot-2022/photo-03.jpg",
          caption: { en: "The team with the aircraft", th: "ทีมกับเครื่องบิน" } },
        { src: "media/images/indoor-flying-robot-2022/photo-04.jpg",
          caption: { en: "Assembling the aircraft", th: "ประกอบเครื่องบิน" } },
        { src: "media/images/indoor-flying-robot-2022/photo-05.jpg",
          caption: { en: "Assembly and wiring", th: "ประกอบและเดินสายไฟ" } },
        { src: "media/images/indoor-flying-robot-2022/photo-06.jpg",
          caption: { en: "Test flight", th: "ทดสอบการบิน" } }
      ],

      // Videos: local mp4/webm in media/videos, or { embed: "https://www.youtube.com/embed/VIDEO_ID" }
      videos: [],

      // Source files in source/<project>/, e.g. { path: "source/my-project/main.cpp" }
      source: []
    }

    // Copy the block above to add more projects. Remember the comma between them.
  ]
};
