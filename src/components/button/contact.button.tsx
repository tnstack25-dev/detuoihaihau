import PhoneCTAButton from "./phone.button"
import ZaloCTAButton from "./zalo.button"

const ContactButtons = () => {
  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-2">
      <PhoneCTAButton />
      <ZaloCTAButton />
    </div>
  )
}

export default ContactButtons