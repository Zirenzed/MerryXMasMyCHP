// แก้ข้อความ/รูปทั้งหมดได้ที่ไฟล์นี้ไฟล์เดียว
// ข้อความในวงเล็บ [ ] คือช่องว่างให้ใส่เรื่องจริงของคุณ
export const content = {
  title: 'Our Christmas Story, Chompoo',
  recipient: 'ชมพู่',
  anniversary: { year: 2023, month: 5, day: 17 },
  // เว้นว่าง = เพลงกล่องดนตรีในตัว, หรือวางไฟล์ใน public/ แล้วใส่ 'song.mp3'
  music: { src: '' },
  hero: {
    eyebrow: 'A Little Christmas Magic…',
    heading: 'Our Christmas Story',
    sub: 'Made with love, for Chompoo.',
    cta: 'Enter Our Little World',
  },
  timeline: [
    { date: '17 พฤษภาคม 2023', title: 'วันเริ่มต้นของเรา', text: '[เล่าเรื่องวันนั้นในแบบของคุณ]' },
    { date: '[วันที่]', title: '[ช่วงเวลาสำคัญ]', text: '[รายละเอียด]' },
    { date: '[วันที่]', title: '[ช่วงเวลาสำคัญ]', text: '[รายละเอียด]' },
    { date: 'คริสต์มาส 2026', title: 'วันนี้', text: '[ข้อความถึงคริสต์มาสปีนี้]' },
  ],
  // ใส่รูปไว้ในโฟลเดอร์ public/photos แล้วแก้ src เช่น 'photos/1.jpg'
  photos: [1, 2, 3, 4, 5, 6].map((n) => ({ src: '', caption: `[คำบรรยายรูปที่ ${n}]` })),
  appreciations: [
    { label: 'รอยยิ้ม', text: '[สิ่งที่ชอบในรอยยิ้มของชมพู่]' },
    { label: 'ความใส่ใจ', text: '[เรื่องเล็ก ๆ ที่ชมพู่ทำให้]' },
    { label: 'เสียงหัวเราะ', text: '[ตอนที่หัวเราะด้วยกัน]' },
    { label: 'ข้าง ๆ กัน', text: '[สิ่งที่อยากขอบคุณ]' },
  ],
  letter: {
    greeting: 'ถึงชมพู่',
    paragraphs: ['[ย่อหน้าเปิดจดหมาย]', '[สิ่งที่อยากบอกในคริสต์มาสนี้]', '[คำสัญญาหรือความหวังสำหรับปีต่อไป]'],
    sign: 'รักเสมอ, [ชื่อของคุณ]',
  },
  gifts: [
    { name: 'กล่องที่ 1', message: '[ของขวัญหรือคูปองชิ้นแรก]' },
    { name: 'กล่องที่ 2', message: '[ของขวัญชิ้นที่สอง]' },
    { name: 'กล่องที่ 3', message: '[เซอร์ไพรส์สุดท้าย]' },
  ],
  finale: {
    heading: 'Our Story Continues',
    text: 'สุขสันต์วันคริสต์มาสนะชมพู่ เรื่องของเรายังมีบทต่อไปเสมอ',
  },
}
