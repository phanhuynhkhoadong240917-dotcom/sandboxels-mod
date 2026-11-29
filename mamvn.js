// Nước mắm (chất lỏng màu cánh gián, thấm vào cơm và bốc hơi khi nóng)
elements.fish_sauce = {
    name: "Fish Sauce",
    color: ["#8b3a00", "#a64b00", "#6e2c00"], // Màu nâu cánh gián / hổ phách đặc trưng
    behavior: behaviors.LIQUID, // Chảy lan như chất lỏng
    category: "liquids", // Nằm trong mục Liquids (Chất lỏng)
    state: "liquid",
    density: 1180, // Hơi nặng hơn nước một chút
    temp: 25,
    tempHigh: 105, // Đun nóng quá 105°C sẽ sôi/bốc hơi
    stateHigh: "steam",
    reactions: {
        // Chan nước mắm lên cơm: cơm nhận thêm chút hương vị/nhiệt nhẹ, nước mắm thấm dần
        "cooked_rice": {
            elem1: null,
            elem2: "cooked_rice",
            temp2: 30
        }
    }
};