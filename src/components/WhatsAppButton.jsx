import "../components/WhatsAppButton.css";

function WhatsAppButton() {
  return (
    <a href="https://api.whatsapp.com/send/?phone=5513997002302&text=Ol%C3%A1%2C+gostaria+de+um+or%C3%A7amento&type=phone_number&app_absent=0&utm_source=ig" 
   class="whatsapp-float" 
   target="_blank">
   <i class="fa-brands fa-whatsapp"></i>
</a>
  );
}

export default WhatsAppButton;