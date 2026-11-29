// 1. Cơm trắng (dạng hạt rời, chịu nhiệt tới 110°C thì thành cơm cháy)
elements.cooked_rice = {
    name: "Cooked Rice",
    color: ["#ffffff", "#f8fafc", "#f1f5f9"], // Trắng hạt cơm
    behavior: behaviors.POWDER, // Rơi từng hạt như bột/gạo
    category: "food",
    state: "solid",
    density: 850,
    temp: 25,
    tempHigh: 110, // Nóng quá 110°C sẽ bắt đầu cháy xém
    stateHigh: "burnt_rice",
    reactions: {
        // Ngấm nước sẽ nở/ẩm nhẹ mà vẫn giữ dạng cơm
        "water": { elem1: "cooked_rice", elem2: null, temp1: 25 }
    }
};

// 2. Cơm cháy (khi đặt gần lò phản ứng hoặc lửa/hỏa tiễn Katyusha)
elements.burnt_rice = {
    name: "Burnt Rice",
    color: ["#5c3a21", "#3b2314", "#784b2a"], // Màu cháy sém nâu đậm
    behavior: behaviors.POWDER,
    category: "food",
    state: "solid",
    density: 780,
    temp: 120,
    tempHigh: 450,
    stateHigh: "ash", // Quá nóng nữa thì hóa tro
    reactions: {
        "fire": { elem1: "ash", elem2: "smoke" }
    }
};