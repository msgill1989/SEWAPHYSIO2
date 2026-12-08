import { PageSEO } from '../components/PageSEO';
import { CLINIC_INFO } from '../data/contact';

export function PrivacyPolicy() {
  return (
    <>
      <PageSEO
        title="Privacy Policy | Cityscape Sewa Physiotherapy Clinic"
        description="Privacy practices for appointment requests and patient inquiries at Cityscape Sewa Physiotherapy, Massage & Chiropractor Clinic."
        canonicalPath="/privacy-policy"
      />

      <section className="py-14 sm:py-20 bg-[#FAFCFB]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="text-xs sm:text-sm font-semibold text-[#167C80]">
            Clinic Information &amp; Privacy
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#123F46]">
            Privacy Policy
          </h1>

          <div className="space-y-4 text-sm sm:text-base text-[#263238]/85 leading-relaxed">
            <p>
              {CLINIC_INFO.name} respects patient privacy and handles inquiry details submitted through this website solely for scheduling coordination and responding to patient requests.
            </p>
            <h2 className="font-display text-xl font-bold text-[#123F46] pt-2">
              Information Submitted Online
            </h2>
            <p>
              When you submit an appointment request, we collect your name, phone number, email address, preferred service department, and preferred date and time window so our clinic staff can contact you to arrange an appointment. Please do not submit sensitive personal health numbers or detailed medical records through the online request form.
            </p>
            <h2 className="font-display text-xl font-bold text-[#123F46] pt-2">
              Appointment Confirmation
            </h2>
            <p>
              Submitting the online appointment form sends a scheduling request rather than an automated confirmation. A clinic coordinator will follow up by phone or email to confirm your visit time.
            </p>
            <h2 className="font-display text-xl font-bold text-[#123F46] pt-2">
              Contact Regarding Privacy
            </h2>
            <p>
              For questions about your personal information or clinic records, please contact our clinic at{' '}
              <a href={CLINIC_INFO.phoneHref} className="text-[#167C80] font-semibold underline">
                {CLINIC_INFO.phone}
              </a>{' '}
              or email{' '}
              <a href={CLINIC_INFO.emailHref} className="text-[#167C80] font-semibold underline">
                {CLINIC_INFO.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
