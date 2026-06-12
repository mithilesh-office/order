import { DELIVERY_CHARGES} from "../constants/deliveryCharges.js";

 class PricingService {

    calculateSubtotal(items) {

    let subtotal = 0;
     for (let i = 0; i < items.length; i++) {
      subtotal += items[i].price * items[i].quantity;
    }
    return subtotal;
    }

    getDeliveryCharge(type) {
        return DELIVERY_CHARGES[type] || 0;
    }
}

export default PricingService;
