// صفحة خدمة نقل العفش في دمياط الجديدة - Furniture Moving Service
import { GetStaticProps } from 'next';
import Image from 'next/image';
import { EnhancedGeoSEO } from '@/components/seo';
import { localBusinessLD, serviceLD } from '@/lib/seo/jsonld';

interface NewDamiettaFurnitureMovingProps {
  jsonLd: any[];
}

export default function NewDamiettaFurnitureMovingPage({ jsonLd }: NewDamiettaFurnitureMovingProps) {
  return (
    <>
      <EnhancedGeoSEO
        title="نقل أثاث دمياط الجديدة - أفضل شركة نقل عفش"
        description="أفضل شركة نقل أثاث في دمياط الجديدة. خدمة احترافية مع الضمان الشامل والتأمين. اتصل الآن للحصول على عرض مجاني."
        canonical="/new-damietta/furniture-moving"
        city="newDamietta"
        service="furniture-moving"
        image="/images/new-damietta-moving-company-worker-4.webp"
        jsonLd={jsonLd}
      />

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative bg-gradient-blue text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="absolute inset-0">
            <img
              src="/images/furniture-packing-service-damietta.webp"
              alt="خدمة نقل العفش في دمياط الجديدة"
              className="w-full h-full object-cover opacity-20"
            />
          </div>
          <div className="relative container mx-auto px-4 py-16 lg:py-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="text-center lg:text-right">
                <h1 className="text-4xl lg:text-6xl font-bold mb-6 text-shadow-lg">
                  نقل أثاث احترافي
                  <span className="block text-blue-300 text-2xl lg:text-3xl mt-2">
                    في دمياط الجديدة
                  </span>
                </h1>
                <p className="text-xl lg:text-2xl mb-8 leading-relaxed opacity-95">
                  خدمة نقل الأثاث الأكثر ثقة في دمياط الجديدة مع الضمان الشامل والتأمين الكامل
                </p>
              </div>
              
              <div className="relative">
                <Image
                  src="/images/new-damietta-moving-company-worker-4.webp"
                  alt="عامل شركة نقل العفش في دمياط الجديدة"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-2xl"
                  priority
                />
                <div className="absolute -bottom-6 -right-6 bg-blue-500 text-white p-4 rounded-xl shadow-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold">+500</div>
                    <div className="text-sm">عميل راضي</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* خدمات النقل */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                خدمات نقل العفش المتكاملة
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                نوفر جميع خدمات نقل الأثاث في دمياط الجديدة بأعلى معايير الجودة والاحترافية
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg card-shadow text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h4a2 2 0 012 2v6H8V5z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">نقل الشقق</h3>
                <p className="text-gray-600 leading-relaxed">
                  نقل محتويات الشقق والمنازل بالكامل مع الفك والتركيب والتغليف المحترف
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg card-shadow text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">نقل الفلل</h3>
                <p className="text-gray-600 leading-relaxed">
                  خدمة نقل الفلل الكاملة مع فريق كبير ومعدات متخصصة للنقل السريع والآمن
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg card-shadow text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">نقل المكاتب</h3>
                <p className="text-gray-600 leading-relaxed">
                  نقل المكاتب والشركات مع الحفاظ على أجهزة الكمبيوتر والوثائق المهمة
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg card-shadow text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">تأمين شامل</h3>
                <p className="text-gray-600 leading-relaxed">
                  تأمين شامل على جميع المنقولات مع ضمان التعويض في حالة الأضرار
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg card-shadow text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">سرعة التنفيذ</h3>
                <p className="text-gray-600 leading-relaxed">
                  التزام بالمواعيد المحددة مع خدمة النقل السريع في نفس اليوم
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg card-shadow text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">خدمة ممتازة</h3>
                <p className="text-gray-600 leading-relaxed">
                  خدمة عملاء متميزة مع متابعة مستمرة لضمان رضاكم الكامل
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* معرض أعمال النقل */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                أحدث مشاريع نقل العفش
              </h2>
              <p className="text-xl text-gray-600">
                صور من أحدث أعمالنا في نقل العفش في دمياط الجديدة
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="relative group overflow-hidden rounded-2xl">
                <Image
                  src="/images/damietta-apartment-furniture-moving.webp"
                  alt="نقل أثاث الشقق في دمياط الجديدة"
                  width={400}
                  height={300}
                  className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-white text-lg font-semibold">نقل شقة كاملة</p>
                </div>
              </div>

              <div className="relative group overflow-hidden rounded-2xl">
                <Image
                  src="/images/furniture-moving-damietta-worker-loading-boxes.webp"
                  alt="تحميل الصناديق أثناء النقل في دمياط الجديدة"
                  width={400}
                  height={300}
                  className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-white text-lg font-semibold">تحميل احترافي</p>
                </div>
              </div>

              <div className="relative group overflow-hidden rounded-2xl">
                <Image
                  src="/images/ras-el-bar-furniture-moving-expert-3.webp"
                  alt="خبير نقل الأثاث في منطقة رأس البر"
                  width={400}
                  height={300}
                  className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-white text-lg font-semibold">خبير معتمد</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* عملية النقل بالفيديو */}
        <section className="py-16 bg-gray-900 text-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                  شاهد عملية النقل المحترفة
                </h2>
                <p className="text-xl mb-8 leading-relaxed opacity-90">
                  فيديو يوضح مراحل عملية نقل العفش من التغليف إلى التسليم مع أعلى معايير الجودة والحماية.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-500 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">1</div>
                    <div>
                      <h4 className="font-semibold">المعاينة والتقدير</h4>
                      <p className="text-gray-300">تقدير دقيق للكمية والوقت المطلوب</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-500 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">2</div>
                    <div>
                      <h4 className="font-semibold">التغليف المحترف</h4>
                      <p className="text-gray-300">حماية كاملة لجميع القطع</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-500 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">3</div>
                    <div>
                      <h4 className="font-semibold">النقل الآمن</h4>
                      <p className="text-gray-300">نقل بأحدث الشاحنات المجهزة</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-500 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">4</div>
                    <div>
                      <h4 className="font-semibold">التسليم والتركيب</h4>
                      <p className="text-gray-300">تسليم وتركيب في المكان الجديد</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <img
                  src="/images/new-damietta-moving-company-worker-4.webp"
                  alt="خدمة نقل الأثاث في دمياط الجديدة"
                  className="w-full rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* احصائيات مذهلة */}
        <section className="py-16 bg-blue-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                أرقامنا تتحدث عن نفسها
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div className="bg-white p-8 rounded-2xl shadow-lg card-shadow">
                <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-gray-600 font-semibold">عملية نقل ناجحة</div>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg card-shadow">
                <div className="text-4xl font-bold text-blue-600 mb-2">99%</div>
                <div className="text-gray-600 font-semibold">معدل رضا العملاء</div>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg card-shadow">
                <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
                <div className="text-gray-600 font-semibold">خدمة مستمرة</div>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg card-shadow">
                <div className="text-4xl font-bold text-blue-600 mb-2">5</div>
                <div className="text-gray-600 font-semibold">سنوات خبرة</div>
              </div>
            </div>
          </div>
        </section>

        {/* اتصل بنا */}
        <section className="py-16 gradient-blue text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              احجز خدمة نقل العفش الآن
            </h2>
            <p className="text-xl mb-8 opacity-95 max-w-2xl mx-auto">
              تواصل معنا الآن واحصل على عرض سعر مجاني لخدمة نقل العفش في دمياط الجديدة
            </p>
          </div>
        </section>
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps<NewDamiettaFurnitureMovingProps> = async () => {
  const jsonLd = [
    localBusinessLD({ cities: ['newDamietta'] }),
    serviceLD({
      name: 'نقل أثاث في دمياط الجديدة',
      description: 'خدمة نقل الأثاث والعفش الاحترافية مع التغليف والتأمين الشامل',
      serviceType: 'MovingService',
      city: 'newDamietta',
      url: '/new-damietta/furniture-moving'
    })
  ];

  return {
    props: {
      jsonLd
    }
  };
};

