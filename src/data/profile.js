export const profile = {
  name: 'Lương Nguyễn Hoàng Thái',
  title: 'Frontend Developer Intern',
  email: 'lt030605@gmail.com',
  phone: '(+84) 886 593 168',
  location: 'Phường Bến Cát, Thành Phố Hồ Chí Minh',
  github: 'https://github.com/hthai2005',
  intro:
    'Sinh viên năm 3 ngành Công nghệ Thông tin tại Đại học Bình Dương, có kiến thức về HTML, CSS, JavaScript, ReactJS. Yêu thích phát triển giao diện web và luôn chủ động học hỏi công nghệ mới. Mong muốn ứng tuyển vị trí Frontend Intern để tích lũy kinh nghiệm thực tế và nâng cao kỹ năng phát triển sản phẩm.',
}

export const education = {
  school: 'Đại học Bình Dương',
  major: 'Chuyên ngành Thiết kế đồ họa',
  period: '2023 — Hiện tại',
}

export const skills = {
  technical: [
    'HTML',
    'CSS',
    'JavaScript',
    'Python',
    'ReactJS',
    'Tailwind CSS',
  ],
  knowledge: [
    'Hiểu biết về Web & Trình duyệt',
    'Giao tiếp API',
  ],
  soft: [
    'Hòa đồng, làm việc nhóm hiệu quả',
    'Thích nghi nhanh với công nghệ mới',
  ],
  languages: ['Tiếng Anh — Giao tiếp & đọc tài liệu kỹ thuật'],
}

export const projects = [
  {
    id: 1,
    title: 'Web Học Từ Vựng',
    subtitle: 'Flashcard Learning App',
    description:
      'Ứng dụng học từ vựng với thuật toán Spaced Repetition (SM-2). Quản lý thẻ, theo dõi tiến độ học tập và tích hợp AI tạo câu hỏi.',
    features: [
      'Quản lý từ vựng & phương pháp SM-2',
      'Biểu đồ tiến độ trực quan',
      'Xác thực JWT',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS'],
    role: 'Phát triển UI, tích hợp API & tính năng tương tác',
    github: 'https://github.com/hthai2005/FlashCard-Study',
    icon: '📚',
  },
  {
    id: 2,
    title: 'Web Xem Phim',
    subtitle: 'Movie Discovery Platform',
    description:
      'Nền tảng khám phá phim với giao diện responsive. Xem phim trending, tìm kiếm, chi tiết phim và quản lý danh sách yêu thích.',
    features: [
      'Phim trending & tìm kiếm',
      'Trang chi tiết phim',
      'Danh sách yêu thích',
    ],
    tech: ['React', 'REST API', 'Responsive UI'],
    role: 'Phát triển giao diện & tích hợp REST API',
    github: 'https://github.com/hthai2005/movievler',
    icon: '🎬',
  },
]

export const navLinks = [
  { href: '#about', label: 'Giới thiệu' },
  { href: '#skills', label: 'Kỹ năng' },
  { href: '#education', label: 'Học vấn' },
  { href: '#projects', label: 'Dự án' },
  { href: '#contact', label: 'Liên hệ' },
]
