// صفحة التواصل مع Google Maps
import Head from 'next/head';
import { GoogleMapsEmbed, GoogleMapsCard } from '@/components/ui';

export default function ContactPage() {
  return (
    <>
      <Head>
        <title>اتصل بنا - شركة نقل عفش دمياط</title>
        <meta name="description" content="تواصل مع شركة نقل عفش دمياط. خدمة عملاء متاحة 24/7." />
      </Head>

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              اتصل بنا
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              نحن هنا لخدمتكم على مدار الساعة. تواصلوا معنا الآن للحصول على استشارة مجانية
            </p>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Details */}
              <div className="space-y-8">
                <div className="text-center lg:text-right">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    معلومات التواصل
                  </h2>
                  <p className="text-xl text-gray-600">
                    يسعدنا التواصل معكم في أي وقت
                  </p>
                </div>

                <div className="grid gap-6">
                  {/* Phone */}

                  {/* WhatsApp */}

                  {/* Email */}
                  <div className="bg-white p-6 rounded-2xl shadow-lg card-shadow">
                    <div className="flex items-center gap-4">
                      <div className="bg-blue-100 p-3 rounded-full">
                        <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">البريد الإلكتروني</h3>
                        <a href="mailto:info@movedamietta.com" className="text-lg text-blue-600 hover:text-blue-800 font-semibold">
                          info@movedamietta.com
                        </a>
                        <p className="text-gray-500 text-sm">رد خلال 24 ساعة</p>
                      </div>
                    </div>
                  </div>

                  {/* Working Hours */}
                  <div className="bg-white p-6 rounded-2xl shadow-lg card-shadow">
                    <div className="flex items-start gap-4">
                      <div className="bg-orange-100 p-3 rounded-full">
                        <svg className="w-6 h-6 text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">مواعيد العمل</h3>
                        <div className="space-y-1 text-gray-600">
                          <div>الاثنين - الخميس: 8:00 - 18:00</div>
                          <div>الجمعة: 8:00 - 17:00</div>
                          <div>السبت: 8:00 - 16:00</div>
                          <div className="text-green-600 font-semibold">الطوارئ: 24/7</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Maps */}
              <div>
                <GoogleMapsCard />
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
      </div>
    </>
  );
}
