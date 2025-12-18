import { Product, Category } from '../types';

export const mockProducts: Product[] = [
  {
    // FIX: Added expiryDate property.
    id: 1, name: "Sữa tươi Vinamilk 1L", brand: "Vinamilk", category: "Sữa", originalPrice: 35000, salePrice: 25000, discountPercent: 29, store: { name: "Bách Hóa Xanh", address: "123 Nguyễn Văn Linh, Q7", distance: 0.8 }, stock: 45, rating: 4.8, reviewCount: 1234, image: "🥛", images: ["🥛", "🐄", "📦"], expiryDate: "30/11/2024", isHotDeal: true, description: "Sữa tươi tiệt trùng Vinamilk 100% được làm từ sữa bò tươi nguyên chất, giàu dưỡng chất tự nhiên, tốt cho sức khỏe."
  },
  {
    // FIX: Added expiryDate property.
    id: 2, name: "Coca Cola 1.5L", brand: "Coca Cola", category: "Đồ uống", originalPrice: 18000, salePrice: 13500, discountPercent: 25, store: { name: "Circle K", address: "456 Lê Văn Việt, Q9", distance: 1.2 }, stock: 8, rating: 4.6, reviewCount: 890, image: "🥤", expiryDate: "01/06/2025", isHotDeal: true, isFastSelling: true, description: "Nước giải khát có gas Coca-Cola với hương vị thơm ngon, sảng khoái, giúp bạn xua tan cơn khát tức thì."
  },
  {
    // FIX: Added expiryDate property.
    id: 3, name: "Dầu ăn Simply 1L", brand: "Simply", category: "Dầu ăn", originalPrice: 45000, salePrice: 35000, discountPercent: 22, store: { name: "Winmart+", address: "789 Võ Văn Ngân, Thủ Đức", distance: 2.1 }, stock: 28, rating: 4.7, reviewCount: 567, image: "🫗", expiryDate: "15/07/2025", isHotDeal: false, description: "Dầu đậu nành Simply nguyên chất 100%, giàu Omega 3-6-9, tốt cho tim mạch."
  },
  {
    // FIX: Added expiryDate property.
    id: 4, name: "Gạo ST25 5kg", brand: "ST25", category: "Gạo", originalPrice: 125000, salePrice: 99000, discountPercent: 21, store: { name: "Co.opmart", address: "321 Phan Văn Trị, Gò Vấp", distance: 1.8 }, stock: 15, rating: 4.9, reviewCount: 2103, image: "🌾", expiryDate: "01/01/2026", isHotDeal: true, description: "Gạo ST25 - loại gạo được công nhận ngon nhất thế giới năm 2019, cho hạt cơm dẻo, thơm, vị ngọt tự nhiên."
  },
  {
    // FIX: Added expiryDate property.
    id: 5, name: "Dầu gội Clear Men 650ml", brand: "Clear", category: "Đồ dùng cá nhân", originalPrice: 125000, salePrice: 89000, discountPercent: 29, store: { name: "Guardian", address: "555 Điện Biên Phủ, Q3", distance: 3.2 }, stock: 32, rating: 4.5, reviewCount: 445, image: "🧴", expiryDate: "12/12/2026", isHotDeal: false, description: "Dầu gội Clear Men Cool Sport bạc hà mát lạnh, sạch gàu, ngăn gàu quay trở lại."
  },
  {
    // FIX: Added expiryDate property.
    id: 6, name: "Nước tương Chinsu 500ml", brand: "Chinsu", category: "Gia vị", originalPrice: 22000, salePrice: 16500, discountPercent: 25, store: { name: "Bách Hóa Xanh", address: "123 Nguyễn Văn Linh, Q7", distance: 0.8 }, stock: 60, rating: 4.8, reviewCount: 987, image: "🍶", expiryDate: "20/05/2025", isHotDeal: false, description: "Nước tương Chinsu tỏi ớt, đậm đà hương vị, cho món ăn thêm phần hấp dẫn."
  },
  {
    // FIX: Added expiryDate property.
    id: 7, name: "Snack Oishi Poca 40g", brand: "Oishi", category: "Đồ ăn vặt", originalPrice: 7000, salePrice: 5000, discountPercent: 28, store: { name: "7-Eleven", address: "101 Tôn Dật Tiên, Q7", distance: 0.5 }, stock: 120, rating: 4.4, reviewCount: 345, image: "🍿", expiryDate: "10/12/2024", isFastSelling: true, description: "Bim bim Oishi vị cua xốc bơ tỏi giòn rụm, thơm ngon khó cưỡng."
  },
  {
    // FIX: Added expiryDate property.
    id: 8, name: "Xúc xích CP 500g", brand: "CP", category: "Đồ đông lạnh", originalPrice: 55000, salePrice: 45000, discountPercent: 18, store: { name: "Winmart+", address: "789 Võ Văn Ngân, Thủ Đức", distance: 2.1 }, stock: 9, rating: 4.6, reviewCount: 210, image: "🌭", expiryDate: "05/11/2024", isHotDeal: true, isFastSelling: true, description: "Xúc xích tiệt trùng CP V-mix, sản phẩm ăn liền tiện lợi, cung cấp năng lượng."
  },
  {
    // FIX: Added expiryDate property.
    id: 9, name: "Bia Heineken thùng 24 lon", brand: "Heineken", category: "Đồ uống", originalPrice: 420000, salePrice: 385000, discountPercent: 8, store: { name: "Co.opmart", address: "321 Phan Văn Trị, Gò Vấp", distance: 1.8 }, stock: 25, rating: 4.9, reviewCount: 1500, image: "🍺", expiryDate: "01/03/2025", isHotDeal: true, description: "Bia Heineken với hương vị hảo hạng, là lựa chọn hoàn hảo cho mọi cuộc vui."
  },
  {
    // FIX: Added expiryDate property.
    id: 10, name: "Mì Hảo Hảo tôm chua cay", brand: "Acecook", category: "Gia vị", originalPrice: 90000, salePrice: 79000, discountPercent: 12, store: { name: "Bách Hóa Xanh", address: "123 Nguyễn Văn Linh, Q7", distance: 0.8 }, stock: 150, rating: 4.9, reviewCount: 5000, image: "🍜", expiryDate: "18/08/2025", isFastSelling: true, description: "Thùng 30 gói mì ăn liền Hảo Hảo hương vị tôm chua cay đậm đà, quen thuộc."
  },
  {
    // FIX: Added expiryDate property.
    id: 11, name: "Sữa chua Vinamilk lốc 4", brand: "Vinamilk", category: "Sữa", originalPrice: 24000, salePrice: 20000, discountPercent: 17, store: { name: "Bách Hóa Xanh", address: "123 Nguyễn Văn Linh, Q7", distance: 0.8 }, stock: 70, rating: 4.7, reviewCount: 888, image: " Yogurt: 🍦", expiryDate: "25/10/2024", description: "Sữa chua ăn Vinamilk có đường, bổ sung canxi và vitamin D3, tốt cho hệ tiêu hóa."
  },
  {
    // FIX: Added expiryDate property.
    id: 12, name: "Khăn giấy Pulppy 180 tờ", brand: "Pulppy", category: "Đồ dùng cá nhân", originalPrice: 25000, salePrice: 19000, discountPercent: 24, store: { name: "Guardian", address: "555 Điện Biên Phủ, Q3", distance: 3.2 }, stock: 40, rating: 4.5, reviewCount: 150, image: "🧻", expiryDate: "01/01/2030", description: "Khăn giấy lụa Pulppy mềm mại, dai, không bụi, an toàn cho da nhạy cảm."
  },
  {
    // FIX: Added expiryDate property.
    id: 13, name: "Bánh Chocopie hộp 12 cái", brand: "Orion", category: "Đồ ăn vặt", originalPrice: 52000, salePrice: 42000, discountPercent: 19, store: { name: "Circle K", address: "456 Lê Văn Việt, Q9", distance: 1.2 }, stock: 55, rating: 4.8, reviewCount: 765, image: "🍩", expiryDate: "14/02/2025", isHotDeal: true, description: "Bánh Chocopie Tình, lớp socola phủ ngoài, nhân marshmallow dẻo thơm, ngon tuyệt."
  },
  {
    // FIX: Added expiryDate property.
    id: 14, name: "Cá hộp 3 Cô Gái", brand: "3 Cô Gái", category: "Đồ đông lạnh", originalPrice: 19000, salePrice: 15000, discountPercent: 21, store: { name: "Co.opmart", address: "321 Phan Văn Trị, Gò Vấp", distance: 1.8 }, stock: 33, rating: 4.6, reviewCount: 321, image: "🥫", expiryDate: "22/09/2026", description: "Cá nục sốt cà chua 3 Cô Gái, hương vị đậm đà, tiện lợi cho bữa ăn gia đình."
  },
  {
    // FIX: Added expiryDate property.
    id: 15, name: "Tương ớt Chinsu 250g", brand: "Chinsu", category: "Gia vị", originalPrice: 12000, salePrice: 9000, discountPercent: 25, store: { name: "Winmart+", address: "789 Võ Văn Ngân, Thủ Đức", distance: 2.1 }, stock: 99, rating: 4.7, reviewCount: 1204, image: "🌶️", expiryDate: "03/04/2025", isFastSelling: true, description: "Tương ớt Chinsu vị cay nồng, là gia vị không thể thiếu trong bếp Việt."
  },
  {
    // FIX: Added expiryDate property.
    id: 16, name: "Kem đánh răng P/S 240g", brand: "P/S", category: "Đồ dùng cá nhân", originalPrice: 38000, salePrice: 29000, discountPercent: 24, store: { name: "Guardian", address: "555 Điện Biên Phủ, Q3", distance: 3.2 }, stock: 65, rating: 4.6, reviewCount: 552, image: "🦷", expiryDate: "01/07/2026", description: "Kem đánh răng P/S Bảo Vệ 123 với công thức Pro-Fluor & Canxi giúp ngừa sâu răng vượt trội."
  },
  {
    // FIX: Added expiryDate property.
    id: 17, name: "Nước rửa chén Sunlight 750g", brand: "Sunlight", category: "Đồ dùng cá nhân", originalPrice: 25000, salePrice: 20000, discountPercent: 20, store: { name: "Bách Hóa Xanh", address: "123 Nguyễn Văn Linh, Q7", distance: 0.8 }, stock: 80, rating: 4.8, reviewCount: 999, image: "🧼", expiryDate: "01/01/2027", description: "Nước rửa chén Sunlight chanh 100, đánh bay dầu mỡ cứng đầu, an toàn cho da tay."
  },
  {
    // FIX: Added expiryDate property.
    id: 18, name: "Trà sữa Nestea 3in1", brand: "Nestea", category: "Đồ uống", originalPrice: 48000, salePrice: 39000, discountPercent: 19, store: { name: "7-Eleven", address: "101 Tôn Dật Tiên, Q7", distance: 0.5 }, stock: 22, rating: 4.5, reviewCount: 432, image: "🧋", expiryDate: "19/06/2025", isHotDeal: true, description: "Hộp 10 gói trà sữa Nestea 3in1 vị truyền thống, thơm ngon, đậm vị trà."
  },
  {
    // FIX: Added expiryDate property.
    id: 19, name: "Bánh gạo One One 150g", brand: "One One", category: "Đồ ăn vặt", originalPrice: 15000, salePrice: 11000, discountPercent: 27, store: { name: "Winmart+", address: "789 Võ Văn Ngân, Thủ Đức", distance: 2.1 }, stock: 48, rating: 4.7, reviewCount: 610, image: "🍘", expiryDate: "11/01/2025", description: "Bánh gạo One One vị ngọt dịu, giòn tan, là món ăn vặt yêu thích của mọi lứa tuổi."
  },
  {
    // FIX: Added expiryDate property.
    id: 20, name: "Nước mắm Nam Ngư 500ml", brand: "Nam Ngư", category: "Gia vị", originalPrice: 28000, salePrice: 22000, discountPercent: 21, store: { name: "Co.opmart", address: "321 Phan Văn Trị, Gò Vấp", distance: 1.8 }, stock: 75, rating: 4.8, reviewCount: 1150, image: "🏺", expiryDate: "08/10/2025", isFastSelling: true, description: "Nước mắm Nam Ngư Đệ Nhị, hương vị thơm ngon, đậm đà, cho món ăn tròn vị."
  },
];


export const mockCategories: Category[] = [
    { id: 'sua', name: 'Sữa', icon: '🥛' },
    { id: 'do-uong', name: 'Đồ uống', icon: '🥤' },
    { id: 'gao', name: 'Gạo', icon: '🌾' },
    { id: 'dau-an', name: 'Dầu ăn', icon: '🫗' },
    { id: 'gia-vi', name: 'Gia vị', icon: '🧂' },
    { id: 'ca-nhan', name: 'Đồ dùng cá nhân', icon: '🧴' },
    { id: 'an-vat', name: 'Đồ ăn vặt', icon: '🍿' },
    { id: 'dong-lanh', name: 'Đồ đông lạnh', icon: '🧊' },
];

export const heroBanners = [
    { productId: 1, title: "ĐẠI TIỆC SỮA TƯƠI", subtitle: "Giảm đến 29%", image: "🥛" },
    { productId: 4, title: "GẠO NGON NHẤT THẾ GIỚI", subtitle: "Giá chỉ 99.000đ", image: "🌾" },
    { productId: 9, title: "GIẢI NHIỆT MÙA HÈ", subtitle: "Bia Heineken giá tốt", image: "🍺" },
    { productId: 2, title: "SẢNG KHOÁI BẤT TẬN", subtitle: "Coca-cola giảm 25%", image: "🥤" },
];