// function useGstPriceCalculator(gstSettings, parkingFees, gst_flag, advance) {
    function useGstPriceCalculator(gstSettings, parkingFees, gst_flag) {
        let price = 0;
        let CGST = 0;
        let SGST = 0;
        let totalPrice = 0;
        if (!gstSettings) {
            return price
        }
    
        if (gst_flag === "Y") {
    
       
    
        // price = parkingFees / (1 + (gstSettings.cgst + gstSettings.sgst) / 100)
        // cgstAmount = sgstAmount = ((parkingFees - price)) / 2;
        // SGST = cgstAmount;
        // SGST = cgstAmount;
        
        // Calculate Amount on Due Amount
        // parkingFees = parkingFees - advance
    
        // price = parkingFees / (1 + (gstSettings.cgst + gstSettings.sgst) / 100)
    
        price = parkingFees / (1 + (Number(gstSettings.cgst) + Number(gstSettings.sgst)) / 100)
        //  console.log(price, 'ccccccccccccccccccc', parkingFees);
        cgstAmount = sgstAmount = ((parkingFees - price)) / 2
        CGST = parseFloat(cgstAmount.toFixed(2));
        SGST = parseFloat(cgstAmount.toFixed(2));

        price = parseFloat(price.toFixed(2))
    
    }
    
        totalPrice = price + CGST + SGST
        totalPrice = Math.round(totalPrice)
        // totalPrice = Math.ceil(totalPrice)
    
        // console.log('ll', price, 'yyyyyyyyyyyzzzzzzzzzzzzzyyyyyyyyyyyyyyy', cgstAmount, '>>>>', totalPrice);
        // if (totalPrice > parkingFees && gstSettings.gst_type == "I") {
        //     totalPrice = parkingFees
        // }

         
    
        return { price, CGST, SGST, totalPrice }
    }
    
    
    export default useGstPriceCalculator