ชุดกราฟิก Tonkla for Kids (แนวตั้ง 9:16, 1080x1920, 30fps)
สีแบรนด์: เขียว #027333 | มิ้นท์ #CFEFD9 | เหลือง #FFE29A | ชมพู #FFB5C5 | ฟ้า #A0D8EF | พื้นครีม #FFF9EE
ฟอนต์: Mali (ไทย) + Fredoka (ตัวเลข) ดาวน์โหลดฟรีที่ Google Fonts

00_DEMO_full.mp4                ตัวอย่างต่อกันครบ (อินโทร > โจทย์แฟลช > เอาท์โทร)
video/01_intro.mp4              อินโทร 3 วิ วางต้นคลิป (หรือหลัง Hook)
video/02_flash_challenge.mp4    โจทย์แฟลช 5 ข้อ + ตัวจับเวลา + เฉลย 430 (11.5 วิ)
video/02b_flash_overlay_alpha.mov  แบบพื้นหลังใส วางทับฟุตเทจตอนแข่งกับเครื่องคิดเลข
                                (ใช้ได้กับ CapCut PC, Premiere, DaVinci, Final Cut)
video/03_outro.mp4              เอาท์โทร ชวนกดติดตาม + โจทย์ให้ตอบในคอมเมนต์ (4 วิ)
stickers/*.png                  ป้ายข้อความพื้นใส ลากวางทับวิดีโอได้เลย
  card_hook = ข้อความเปิดคลิป | card_step1/2 = ขั้นที่ 1/2 | card_practice = ฝึกวันละ 15 นาที
  card_win = ชนะ! | card_answer = 430 | thought_abacus = ลูกคิดในความคิด (วางเหนือหัวน้อง)
  lower_third = ป้ายชื่อครู | watermark = โลโก้มุมจอ | thumbnail = ภาพปกคลิป
sfx/*.wav                       เสียงเอฟเฟกต์ pop / tick / ding / bead / whoosh (ทำเอง ไม่ติดลิขสิทธิ์)
logo_transparent.png            โลโก้พื้นใส

หมายเหตุ: ไฟล์ video/02b_flash_overlay_alpha.mov (106 MB) ใหญ่เกินกว่า GitHub รับได้ จึงไม่ได้เก็บไว้ที่นี่
สร้างใหม่ได้ด้วยคำสั่ง (ต้องมี Node.js, Playwright และ ffmpeg):
  cd tonkla-video-kit/render && node render.js .. flash
แก้ข้อความ/สี/โจทย์ได้ที่ render/scenes.html แล้วรันคำสั่งเดิมเพื่อสร้างไฟล์ใหม่
