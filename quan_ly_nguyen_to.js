// Mod: Qu?n Lý Nguyên T? Ti?ng Vi?t (Tuong t? ElementsManager)
(function() {
    // 1. T?o nút m? giao di?n Qu?n Lý trên thanh công c? c?a game
    window.addEventListener("load", function() {
        const toolbar = document.getElementById("toolControls") || document.body;
        const btn = document.createElement("button");
        btn.innerText = "??? Qu?n Lý Nguyên T?";
        btn.style.cssText = "background:#2563eb; color:white; border:none; padding:6px 12px; margin:4px; border-radius:4px; cursor:pointer; font-weight:bold; font-family:sans-serif;";
        btn.onclick = toggleVNElementManager;
        toolbar.appendChild(btn);
    });

    // 2. T?o h?p tho?i giao di?n ti?ng Vi?t
    function createManagerUI() {
        if (document.getElementById("vnElementManagerModal")) return;

        const modal = document.createElement("div");
        modal.id = "vnElementManagerModal";
        modal.style.cssText = "display:none; position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); background:#1e293b; color:#f8fafc; padding:20px; border-radius:8px; border:2px solid #38bdf8; z-index:99999; width:340px; font-family:sans-serif; box-shadow:0 10px 25px rgba(0,0,0,0.7);";

        modal.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid #334155; padding-bottom:8px;">
                <h3 style="margin:0; color:#38bdf8; font-size:16px;">??? Qu?n Lý Nguyên T?</h3>
                <button id="closeVNManager" style="background:#ef4444; color:white; border:none; border-radius:4px; padding:2px 8px; cursor:pointer;">X</button>
            </div>

            <label style="font-size:12px; color:#94a3b8;">Mã ID nguyên t? (vi?t li?n, không d?u):</label>
            <input id="vnElemId" type="text" placeholder="vd: pho_bo, hat_nhan_x" style="width:100%; padding:6px; margin:4px 0 10px 0; background:#0f172a; color:white; border:1px solid #475569; border-radius:4px; box-sizing:border-box;">

            <label style="font-size:12px; color:#94a3b8;">Tên hi?n th?:</label>
            <input id="vnElemName" type="text" placeholder="vd: Ph? Bò" style="width:100%; padding:6px; margin:4px 0 10px 0; background:#0f172a; color:white; border:1px solid #475569; border-radius:4px; box-sizing:border-box;">

            <div style="display:flex; gap:8px; margin-bottom:10px;">
                <div style="flex:1;">
                    <label style="font-size:12px; color:#94a3b8;">Màu s?c:</label>
                    <input id="vnElemColor" type="color" value="#22c55e" style="width:100%; height:32px; border:none; background:none; cursor:pointer;">
                </div>
                <div style="flex:1;">
                    <label style="font-size:12px; color:#94a3b8;">Tính ch?t v?t lý:</label>
                    <select id="vnElemBehavior" style="width:100%; padding:6px; background:#0f172a; color:white; border:1px solid #475569; border-radius:4px;">
                        <option value="POWDER">B?t / H?t roi (POWDER)</option>
                        <option value="LIQUID">Ch?t l?ng (LIQUID)</option>
                        <option value="GAS">Ch?t khí bay lên (GAS)</option>
                        <option value="WALL">Tu?ng c? d?nh (WALL)</option>
                        <option value="BOUNCE">Bay n?y t? do (BOUNCE)</option>
                    </select>
                </div>
            </div>

            <div style="display:flex; gap:8px; margin-bottom:14px;">
                <div style="flex:1;">
                    <label style="font-size:12px; color:#94a3b8;">Nhóm m?c (Category):</label>
                    <select id="vnElemCategory" style="width:100%; padding:6px; background:#0f172a; color:white; border:1px solid #475569; border-radius:4px;">
                        <option value="solids">Ch?t r?n (Solids)</option>
                        <option value="liquids">Ch?t l?ng (Liquids)</option>
                        <option value="gases">Ch?t khí (Gases)</option>
                        <option value="food">Th?c an (Food)</option>
                        <option value="energy">Nang lu?ng (Energy)</option>
                        <option value="weapons">Vu khí (Weapons)</option>
                    </select>
                </div>
                <div style="flex:1;">
                    <label style="font-size:12px; color:#94a3b8;">Nhi?t d? m?c d?nh (°C):</label>
                    <input id="vnElemTemp" type="number" value="25" style="width:100%; padding:6px; background:#0f172a; color:white; border:1px solid #475569; border-radius:4px; box-sizing:border-box;">
                </div>
            </div>

            <div style="display:flex; gap:8px;">
                <button id="saveVNElem" style="flex:2; background:#10b981; color:white; border:none; padding:8px; border-radius:4px; font-weight:bold; cursor:pointer;">? T?o / C?p Nh?t</button>
                <button id="deleteVNElem" style="flex:1; background:#dc2626; color:white; border:none; padding:8px; border-radius:4px; font-weight:bold; cursor:pointer;">??? Xóa</button>
            </div>
            <p id="vnManagerStatus" style="font-size:12px; color:#fbbf24; margin:8px 0 0 0; text-align:center;"></p>
        `;

        document.body.appendChild(modal);

        document.getElementById("closeVNManager").onclick = () => modal.style.display = "none";
        document.getElementById("saveVNElem").onclick = saveCustomElement;
        document.getElementById("deleteVNElem").onclick = deleteCustomElement;
    }

    function toggleVNElementManager() {
        createManagerUI();
        const modal = document.getElementById("vnElementManagerModal");
        modal.style.display = modal.style.display === "none" ? "block" : "none";
    }

    // 3. Hàm thêm ho?c s?a nguyên t? tr?c ti?p trong game
    function saveCustomElement() {
        const id = document.getElementById("vnElemId").value.trim().toLowerCase().replace(/[^a-z0-9_]/g, "_");
        const name = document.getElementById("vnElemName").value.trim() || id;
        const color = document.getElementById("vnElemColor").value; // Dùng mã hex don chu?n tránh l?i showInfo
        const behaviorKey = document.getElementById("vnElemBehavior").value;
        const category = document.getElementById("vnElemCategory").value;
        const temp = parseFloat(document.getElementById("vnElemTemp").value) || 20;
        const status = document.getElementById("vnManagerStatus");

        if (!id) {
            status.innerText = "?? Vui lòng nh?p Mã ID nguyên t?!";
            return;
        }

        const stateMap = {
            "POWDER": "solid",
            "WALL": "solid",
            "LIQUID": "liquid",
            "GAS": "gas",
            "BOUNCE": "gas"
        };

        elements[id] = {
            name: name,
            color: color,
            behavior: behaviors[behaviorKey] || behaviors.POWDER,
            category: category,
            state: stateMap[behaviorKey] || "solid",
            density: behaviorKey === "LIQUID" ? 1000 : (behaviorKey === "GAS" ? 1 : 2500),
            temp: temp
        };

        // C?p nh?t l?i nút nguyên t? trên thanh công c? Sandboxels
        if (typeof createElementButton === "function") {
            const oldBtn = document.getElementById("elementButton-" + id);
            if (oldBtn) oldBtn.remove();
            createElementButton(id);
        }

        status.innerText = "? Ðã luu nguyên t?: " + name + " (" + id + ")";
    }

    // 4. Hàm xóa nguyên t?
    function deleteCustomElement() {
        const id = document.getElementById("vnElemId").value.trim().toLowerCase();
        const status = document.getElementById("vnManagerStatus");

        if (!id || !elements[id]) {
            status.innerText = "?? Không tìm th?y ID này d? xóa!";
            return;
        }

        delete elements[id];
        const btn = document.getElementById("elementButton-" + id);
        if (btn) btn.remove();

        status.innerText = "??? Ðã xóa nguyên t?: " + id;
    }
})();
