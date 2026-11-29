// Định nghĩa Tua-bin (Turbine) biến hơi nước nóng thành điện năng
elements.turbine = {
    name: "Turbine",
    color: ["#64748b", "#94a3b8", "#475569"], // Màu kim loại có hiệu ứng hạt quay
    behavior: behaviors.WALL, // Đứng yên làm trục/cánh tua-bin cố định
    category: "machines", // Nằm trong mục Machines (Máy móc)
    state: "solid",
    density: 7850,
    conduct: 1, // Dẫn điện cực tốt để truyền điện sang dây dẫn/kim loại chạm vào
    temp: 20,
    tempHigh: 1500,
    stateHigh: "molten_iron",
    reactions: {
        // Khi hơi nước (steam) bay vào tua-bin:
        "steam": {
            elem1: "turbine",
            elem2: "water", // Ngưng tụ hơi nước thành nước rơi xuống tái sử dụng
            charge1: 1,     // Kích hoạt phát điện (1 đơn vị điện tích) ngay tại tua-bin!
            temp2: 60       // Hạ nhiệt độ nước ngưng tụ xuống 60°C
        }
    }
};