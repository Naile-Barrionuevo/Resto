import React, { useState, useRef } from "react";
import styles from "./Cart.module.css";
import { FiTrash2, FiX } from "react-icons/fi";
import DOMPurify from 'dompurify';

const WHATSAPP_NUMBER = "351ejemplo"; // Configurable
const BANK_ALIAS = "alias de ejemplo"; // Configurable
const BANK_CBU = "cbu de ejemplo"; // Configurable
const PAYMENT_LINK = "https://mpago.la/"; // Configurable

// Ejemplo de items en el carrito
const initialCart = [
  { id: 1, name: "Classic Burger", qty: 2, price: 12, imageUrl: "/images/burger.jpg" },
  { id: 2, name: "Truffle Fries", qty: 1, price: 8, imageUrl: "/images/fries.jpg" },
];

// Utilidad de validación y sanitización
function validateInput(value, { type = 'text', maxLength = 100, pattern, whitelist } = {}) {
  if (typeof value !== 'string') return '';
  let val = value.slice(0, maxLength);
  if (type === 'number') val = val.replace(/[^0-9]/g, '');
  if (pattern && !pattern.test(val)) return '';
  if (whitelist && !whitelist.includes(val)) return '';
  return DOMPurify.sanitize(val);
}

function Cart({ isOpen, onClose }) {
  const [cart, setCart] = useState(initialCart);
  const [discount, setDiscount] = useState("");
  const [showCheckout, setShowCheckout] = useState(false);
  const [step, setStep] = useState(1);
  const [deliveryOption, setDeliveryOption] = useState("");
  const [paymentOption, setPaymentOption] = useState("");
  const [deliveryData, setDeliveryData] = useState({
    name: "",
    phone: "",
    address: "",
    floor: "",
    references: ""
  });
  const [errors, setErrors] = useState({});
  const drawerRef = useRef();

  const removeItem = (id) => setCart(cart.filter((item) => item.id !== id));
  const handleDiscount = () => {};
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // --- Checkout Flow ---
  const handlePayClick = () => {
    setShowCheckout(true);
    setStep(1);
  };

  const handleNext = () => {
    let newErrors = {};
    if (!DELIVERY_OPTIONS.includes(deliveryOption)) newErrors.deliveryOption = true;
    if (deliveryOption === 'delivery' && !PAYMENT_OPTIONS.includes(paymentOption)) newErrors.paymentOption = true;
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      if (deliveryOption === "delivery") setStep(2);
      else handleFinish();
    }
  };

  const handleDeliveryChange = (e) => {
    const { name, value } = e.target;
    let config = {};
    if (name === 'phone') config = { type: 'number', maxLength: 15, pattern: /^\d{7,15}$/ };
    if (name === 'name') config = { maxLength: 60 };
    if (name === 'address') config = { maxLength: 80 };
    if (name === 'floor') config = { maxLength: 20 };
    if (name === 'references') config = { maxLength: 120 };
    setDeliveryData({ ...deliveryData, [name]: validateInput(value, config) });
  };

  const handleFinish = () => {
    // Validación si es delivery
    if (deliveryOption === "delivery") {
      let newErrors = {};
      if (!deliveryData.name) newErrors.name = true;
      if (!deliveryData.phone) newErrors.phone = true;
      if (!deliveryData.address) newErrors.address = true;
      setErrors(newErrors);
      if (Object.keys(newErrors).length > 0) return;
    }
    // Construir mensaje WhatsApp
    let msg = `Hola!%0AQuiero hacer un pedido:%0A`;
    cart.forEach(item => {
      msg += `- ${item.qty} x ${item.name} ($${(item.price * item.qty).toFixed(2)})%0A`;
    });
    msg += `%0ATOTAL A ABONAR: $${total.toFixed(2)}%0A`;
    msg += `ENTREGA: ${deliveryOption === "local" ? "Retiro en el Local" : "Delivery a Domicilio"}%0A`;
    if (deliveryOption === "delivery") {
      msg += `Nombre: ${DOMPurify.sanitize(deliveryData.name)}%0A`;
      msg += `Teléfono: ${deliveryData.phone}%0A`;
      msg += `Dirección: ${deliveryData.address}%0A`;
      if (deliveryData.floor) msg += `Piso/Depto: ${deliveryData.floor}%0A`;
      if (deliveryData.references) msg += `Referencias: ${deliveryData.references}%0A`;
      msg += `MÉTODO DE PAGO: ${paymentOption === "cash" ? "Efectivo" : "Transferencia Bancaria"}%0A`;
      if (paymentOption === "transfer") {
        msg += `Alias: ${BANK_ALIAS}%0A`;
        msg += `CBU: ${BANK_CBU}%0A`;
        msg += `Link de Pago: ${PAYMENT_LINK}%0A`;
      }
    }
    msg += `%0A¡Gracias por tu pedido!`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
    window.open(url, "_blank");
    setShowCheckout(false);
    setStep(1);
    onClose && onClose();
  };

  // Cierre al hacer click fuera del drawer
  const handleOverlayClick = (e) => {
    if (drawerRef.current && !drawerRef.current.contains(e.target)) {
      onClose && onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles["cart-overlay"]} onClick={handleOverlayClick}>
      <aside className={styles["cart-drawer"]} ref={drawerRef}>
        <button className={styles["cart-close-btn"]} onClick={onClose} aria-label="Cerrar carrito">
          <FiX />
        </button>
        {!showCheckout && (
          <>
            <div className={styles["cart-header"]}>
              TU PEDIDO
              <div className={styles["cart-header-underline"]}></div>
            </div>
            <div className={styles["cart-items"]}>
              {cart.length === 0 ? (
                <div className={styles["cart-empty"]}>Tu carrito está vacío.</div>
              ) : (
                cart.map((item) => (
                  <div className={styles["cart-item"]} key={item.id}>
                    <div className={styles["cart-item-info"]}>
                      <span className={styles["cart-item-name"]}><b>{item.qty} x</b> {item.name}</span>
                    </div>
                    <span className={styles["cart-item-price"]}>${(item.price * item.qty).toFixed(2)}</span>
                    <button
                      className={styles["cart-remove-btn"]}
                      onClick={() => removeItem(item.id)}
                      aria-label={`Eliminar ${item.name}`}
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                ))
              )}
            </div>
            <hr className={styles["cart-divider"]} />
            <div className={styles["cart-discount"]}>
              <input
                className={styles["cart-discount-input"]}
                type="text"
                placeholder="Código de descuento"
                value={discount}
                onChange={(e) => setDiscount(validateInput(e.target.value, { maxLength: 20 }))}
              />
              <button className={styles["cart-discount-btn"]} onClick={handleDiscount}>
                Aplicar
              </button>
            </div>
            <div className={styles["cart-summary"]}>
              <span className={styles["cart-total-label"]}>Total:</span>
              <span className={styles["cart-total-value"]}>${total.toFixed(2)}</span>
            </div>
            <div className={styles["cart-footer-fixed"]}>
              <button className={styles["cart-checkout-btn"]} onClick={handlePayClick}>PAGAR</button>
            </div>
          </>
        )}
        {showCheckout && (
          <div className={styles["checkout-modal"]}>
            {step === 1 && (
              <div className={styles["checkout-step"]}>
                <div className={styles["checkout-title"]}>Opciones de Envío y Pago</div>
                <div className={styles["checkout-section"]}>
                  <div className={styles["checkout-label"]}>¿Cómo deseas recibir tu pedido?</div>
                  <label className={styles["checkout-radioLabel"]}>
                    <input type="radio" name="deliveryOption" value="local" checked={deliveryOption === "local"} onChange={() => { setDeliveryOption("local"); setPaymentOption(""); }} />
                    Retirar en el Local
                  </label>
                  <label className={styles["checkout-radioLabel"]}>
                    <input type="radio" name="deliveryOption" value="delivery" checked={deliveryOption === "delivery"} onChange={() => setDeliveryOption("delivery")} />
                    Delivery a Domicilio
                  </label>
                  {errors.deliveryOption && <div className={styles["checkout-error"]}>Selecciona una opción de entrega.</div>}
                </div>
                {deliveryOption === "delivery" && (
                  <div className={styles["checkout-section"]}>
                    <div className={styles["checkout-label"]}>¿Cómo deseas abonar?</div>
                    <label className={styles["checkout-radioLabel"]}>
                      <input type="radio" name="paymentOption" value="cash" checked={paymentOption === "cash"} onChange={() => setPaymentOption("cash")} />
                      Efectivo
                    </label>
                    <label className={styles["checkout-radioLabel"]}>
                      <input type="radio" name="paymentOption" value="transfer" checked={paymentOption === "transfer"} onChange={() => setPaymentOption("transfer")} />
                      Transferencia Bancaria
                    </label>
                    {errors.paymentOption && <div className={styles["checkout-error"]}>Selecciona un método de pago.</div>}
                  </div>
                )}
                <button className={styles["checkout-nextBtn"]} onClick={handleNext}>SIGUIENTE</button>
              </div>
            )}
            {step === 2 && deliveryOption === "delivery" && (
              <div className={styles["checkout-step"]}>
                <div className={styles["checkout-title"]}>Datos de Envío</div>
                <div className={styles["checkout-section"]}>
                  <label className={styles["checkout-label"]}>
                    Nombre Completo*
                    <input type="text" name="name" value={deliveryData.name} onChange={handleDeliveryChange} className={styles[errors.name ? "checkout-inputError" : "checkout-input"]} />
                  </label>
                  <label className={styles["checkout-label"]}>
                    Teléfono*
                    <input type="tel" name="phone" value={deliveryData.phone} onChange={handleDeliveryChange} className={styles[errors.phone ? "checkout-inputError" : "checkout-input"]} />
                  </label>
                  <label className={styles["checkout-label"]}>
                    Dirección*
                    <input type="text" name="address" value={deliveryData.address} onChange={handleDeliveryChange} className={styles[errors.address ? "checkout-inputError" : "checkout-input"]} />
                  </label>
                  <label className={styles["checkout-label"]}>
                    Piso/Departamento
                    <input type="text" name="floor" value={deliveryData.floor} onChange={handleDeliveryChange} className={styles["checkout-input"]} />
                  </label>
                  <label className={styles["checkout-label"]}>
                    Especificaciones/Referencias
                    <textarea name="references" value={deliveryData.references} onChange={handleDeliveryChange} className={styles["checkout-input"]} />
                  </label>
                </div>
                <button className={styles["checkout-nextBtn"]} onClick={handleFinish}>FINALIZAR COMPRA</button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}

export default Cart;
