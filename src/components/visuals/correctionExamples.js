export const correctionExamples = [
  {
    type: 'Telex typo',
    input: 'Toi muoons ddawng kys hocj theem lowps tieengs Anh',
    older: 'Tôi muons ddawing kys hoc theem lowps tieengs Anh',
    correct: 'Tôi muốn đăng ký học thêm lớp tiếng Anh',
    gloss: 'I want to sign up for an extra English class',
  },
  {
    type: 'Split words',
    input: 'Hà ng hó a đượ c vậ n chuyể n bằ ng đườ ng bộ',
    older: 'Hàm ứng phó ra được cơ vận án chuyển án bằng đường đường cán bộ',
    correct: 'Hàng hóa được vận chuyển bằng đường bộ',
    gloss: 'Goods are transported by road',
  },
  {
    type: 'Split words',
    input: 'Thờ i tiế t hôm nay có mư a rà o',
    older: 'Thời gian tiếp từ hôm nay có mưa rào rào',
    correct: 'Thời tiết hôm nay có mưa rào',
    gloss: "Today's weather has showers",
  },
  {
    type: 'No accents',
    input: 'Hom nay toi di cho mua rau va thit de nau com toi',
    older: 'Hôm nay tôi đi chợ mua rau và thịt để nấu cơm tôi',
    correct: 'Hôm nay tôi đi chợ mua rau và thịt để nấu cơm tối',
    gloss: 'Today I went to the market to buy vegetables and meat for dinner',
  },
  {
    type: 'Letter read as number',
    input: 'Phòng họp số 3 tầng 1O, tòa nhà B',
    older: 'Phòng họp số 3 tầng 1O, tòa nhà B',
    correct: 'Phòng họp số 3 tầng 10, tòa nhà B',
    gloss: 'Meeting room 3, floor 10, building B',
  },
  {
    type: 'Spacing around numbers',
    input: 'Thời gian làm việc từ 8giờ đến 17 giờ 30phút',
    older: 'Thời gian làm việc từ 8 giờ đến 17 giờ 30phút',
    correct: 'Thời gian làm việc từ 8 giờ đến 17 giờ 30 phút',
    gloss: 'Working hours are from 8:00 to 17:30',
  },
]
