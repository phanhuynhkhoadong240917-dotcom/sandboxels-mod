// Định nghĩa Uranium-238 (ít phân hạch dây chuyền, có khả năng bắt giữ neutron)
elements.uranium_238 = {
    name: "Uranium-238",
    color: "#2f7a3e", // Xanh đậm hơn Uranium-235 một chút để dễ phân biệt
    behavior: behaviors.POWDER,
    category: "solids",
    state: "solid",
    density: 19100, // Khối lượng riêng sát thực tế của Uranium
    temp: 20,
    tempHigh: 1132,
    stateHigh: "molten_uranium",
    reactions: {
        // Khi neutron_mod chạm vào Uranium-238:
        // Hấp thụ neutron (xóa neutron_mod), giữ lại U-238 và tăng nhẹ nhiệt độ
        "neutron_mod": {
            elem1: "uranium_238",
            elem2: null,
            temp1: 80
        }
    }
};