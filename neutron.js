// Định nghĩa hạt Neutron tùy chỉnh (bay hỗn loạn và kích hoạt phân hạch)
elements.neutron_mod = {
    color: "#ffffff",
    behavior: behaviors.BOUNCE, // Bay nảy tung tăng khắp nơi
    category: "energy",
    state: "gas",
    density: 0.1,
    temp: 20,
    reactions: {
        // Khi neutron chạm vào Uranium-235
        "uranium_235": { 
            elem1: "neutron_mod", // Neutron cũ vẫn tiếp tục bay
            elem2: "fission_burst" // Biến Uranium-235 thành điểm phát nổ phân hạch
        }
    }
};

// Định nghĩa Uranium-235
elements.uranium_235 = {
    color: "#43b548",
    behavior: behaviors.POWDER, // Dạng bột/quặng nặng rơi xuống
    category: "solids",
    state: "solid",
    density: 19050, // Khối lượng riêng thực tế của Uranium
    tempHigh: 1132, // Điểm nóng chảy
    stateHigh: "molten_uranium"
};

// Điểm trung gian xử lý việc giải phóng nhiệt + tạo thêm 2 neutron mới (tổng cộng thành 3 neutron)
elements.fission_burst = {
    color: "#ffea00",
    behavior: behaviors.SELFDELETE, // Biến mất ngay sau 1 tick
    category: "hidden", // Ẩn khỏi thanh công cụ cho gọn
    state: "gas",
    temp: 3500, // Giải phóng lượng nhiệt cực lớn (3500°C)
    tick: function(pixel) {
        // Kiểm tra 8 ô xung quanh để sinh ra 2 neutron mới (cộng với 1 neutron ban đầu = 3 neutron)
        let spawned = 0;
        let neighbors = [
            [-1, -1], [0, -1], [1, -1],
            [-1,  0],          [1,  0],
            [-1,  1], [0,  1], [1,  1]
        ];
        // Xáo trộn hướng bay ngẫu nhiên
        neighbors.sort(() => Math.random() - 0.5);

        for (let i = 0; i < neighbors.length; i++) {
            if (spawned >= 2) break; // Chỉ tạo thêm tối đa 2 hạt mới
            let nx = pixel.x + neighbors[i][0];
            let ny = pixel.y + neighbors[i][1];
            
            // Nếu ô xung quanh trống, thả neutron mới vào đó
            if (isEmpty(nx, ny)) {
                createPixel("neutron_mod", nx, ny);
                pixelMap[nx][ny].temp = 1500; // Neutron mới mang theo nhiệt nóng
                spawned++;
            }
        }
    }
};