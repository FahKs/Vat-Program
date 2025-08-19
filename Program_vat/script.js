document.addEventListener("DOMContentLoaded", function () {
    const COST_PER_CM2 = 0.0152176834184359; // ต้นทุนต่อ ตารางเซนติเมตร (รวม Vat แล้ว)
    const COLOR_COST_PER_CM2 = 0.003;        // ค่าสีต่อ ตารางเซนติเมตร
    const VAT_RATE = 0.07;

    const form = document.getElementById("materialForm");
    const thicknessInput = document.getElementById("plasticwoodThickness");
    const dropdownItems = document.querySelectorAll(".dropdown-item");
    const selectedLayerText = document.getElementById("selectedLayerText");

    // เลือก dropdown → ตั้งค่าความหนา
    dropdownItems.forEach(item => {
        item.addEventListener("click", function (e) {
            e.preventDefault();
            const thickness = this.getAttribute("data-thickness");
            thicknessInput.value = thickness;
            selectedLayerText.textContent = this.textContent;
        });
    });

    // เมื่อ submit form
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const widthCm = parseFloat(document.getElementById("width").value) || 0;
        const lengthCm = parseFloat(document.getElementById("length").value) || 0;
        // บรรทัดนี้ถูกลบไปแล้ว: const includeColor = document.getElementById("includeColor").checked;
        const thickness = parseFloat(thicknessInput.value);

        // 1. แปลงจาก เซนติเมตร → เมตร
        const widthM = widthCm / 100;
        const lengthM = lengthCm / 100;

        // 2. คำนวณพื้นที่
        const areaCm2 = widthCm * lengthCm;
        const areaM2 = widthM * lengthM;

        // 3. ค่าต้นทุนแผ่น
        const sheetCost = COST_PER_CM2 * areaCm2;

        // 4. ค่าสี
        const colorCost = COLOR_COST_PER_CM2 * areaCm2; // ค่าสีจะถูกคำนวณเสมอ

        // 5. ค่าขนส่ง (เงื่อนไขใหม่: 1.5 ตร.ม.)
        let shippingCost = 0;
        if (areaM2 >= 1.5) {
            shippingCost = 500;
        } else {
            shippingCost = 300;
        }

        // 6. ราคาก่อน VAT
        const priceBeforeVat = (sheetCost + colorCost + shippingCost) * thickness;

        // 7. VAT และราคาสุทธิ
        const vatAmount = priceBeforeVat * VAT_RATE;
        const totalPrice = priceBeforeVat + vatAmount;

        // แสดงผลลัพธ์
        document.getElementById("resultThickness").textContent = thickness.toFixed(2);
        document.getElementById("resultWidthCm").textContent = widthCm.toFixed(2);
        document.getElementById("resultLengthCm").textContent = lengthCm.toFixed(2);
        document.getElementById("resultWidthM").textContent = widthM.toFixed(2);
        document.getElementById("resultLengthM").textContent = lengthM.toFixed(2);
        document.getElementById("resultSheetCost").textContent = sheetCost.toFixed(2);
        document.getElementById("resultColorCost").textContent = colorCost.toFixed(2);
        document.getElementById("resultShippingCost").textContent = shippingCost.toFixed(2);
        document.getElementById("resultPriceBeforeVat").textContent = priceBeforeVat.toFixed(2);
        document.getElementById("resultVatAmount").textContent = vatAmount.toFixed(2);
        document.getElementById("resultTotal").textContent = totalPrice.toFixed(2);

        // ซ่อนบรรทัดพื้นที่ (ตร.ซม.) และพื้นที่ (ตร.ม.)
        document.getElementById("resultAreaCm").closest('p').style.display = "none";
        document.getElementById("resultAreaM").closest('p').style.display = "none";

        document.getElementById("resultCard").style.display = "block";
    });
});