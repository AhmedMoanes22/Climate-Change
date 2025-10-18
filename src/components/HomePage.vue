<template>
  <div>
    <!-- Header -->
    <header class="bg-[#f09636] shadow-md fixed top-0 left-0 right-0 z-50">
      <div class="container mx-auto px-4 py-4 flex justify-between items-center">
        <nav class="flex space-x-4">
          <a class="text-black hover:text-gray-900" href="#home">HOME</a>
          <a class="text-black hover:text-gray-900" href="#gallery">GALLERY</a>
          <a class="text-black hover:text-gray-900" href="#featured">OVERVIEW</a>
          <a class="text-black hover:text-gray-900" href="#about">USER MANUAL</a>
        </nav>
        <div class="flex items-center space-x-2">
          <img :src="logo" alt="Logo" class="w-15" />
          <span class="text-2xl font-bold font-mono">CCRR</span>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="pt-20">
      <!-- Home Section -->
      <section id="" class="relative h-screen w-screen mb-20">
        <img :src="imageSrc" alt="Background Image" class="w-full h-full object-cover" />
        <div class="absolute inset-0 flex flex-col justify-center items-center text-center text-black">
          <h1 id="head" class="text-6xl font-bold animated-background">CLIMATE CHANGE RISK RESILIENCE PLATFORM</h1>
          <div class="text-center mt-8">
            <BlobButton id="home-btn" @click="start">START YOUR RISK ASSESSMENT</BlobButton>
          </div>
        </div>
      </section>

      <!-- Glimpse of Climate Change Impacts Section -->
      <section id="home" class="bg-white py-12 mb-20">
      <div class="container mx-auto px-4">
  <h2 class="text-4xl font-bold mb-8 text-center">Glimpse of Climate Change Impacts on Built Heritage</h2>
  <strong class="block text-xl mb-8 text-gray-700 text-justify hyphens-auto tracking-tight leading-relaxed max-w-3xl mx-auto">
    The loss of our cultural legacy is happening at an alarming rate, not only due to the impact of humans and natural deterioration but also as a consequence of environmental changes, climatic conditions and natural disasters. This non-renewable resource must be protected for future generations in all of its varied physical manifestations, as it is a crucial part of both our individual and group identity. However, the risks associated with climate change increases the frequency and intensity of extreme weather events that poses an additional challenge for the sustainable management and conservation of cultural heritage. Hence, necessitating improved adaptation and mitigation strategies in this vulnerable sector.
  </strong>

          <!-- Swiper Container -->
          <div class="swiper-container relative">
            <div class="swiper-wrapper">
              <!-- Slide 1 -->
              <div class="swiper-slide">
                <div class="bg-gray-100 p-8 rounded-lg shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 w-full max-w-2xl mx-auto h-96 flex items-center justify-center">
                  <p class="text-xl text-gray-700 text-center">
                   In the Mediterranean region, including Egypt, sea levels have been rising at an average rate of 2.8 mm per year over the past 30 years. By 2100, sea levels could rise by up to 90 cm, threatening numerous coastal heritage sites (Elhaddad, 2022). 49 Cultural UNESCO heritage sites lie along high risk coastal areas including well known touristic locations such as in Alexandria, Damietta, Rashid in Egypt (Bonazza et al., 2020).
                  </p>
                </div>
              </div>

              <!-- Slide 2 -->
              <div class="swiper-slide">
                <div class="bg-gray-100 p-8 rounded-lg shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 w-full max-w-2xl mx-auto h-96 flex items-center justify-center">
                  <p class="text-xl text-gray-700 text-center">
                    Higher temperatures contribute to thermal stress on materials used in historic buildings, such as marble and stone, leading to accelerated deterioration (Bonazza et al., 2020).
                  </p>
                </div>
              </div>

              <!-- Slide 3 -->
              <div class="swiper-slide">
                <div class="bg-gray-100 p-8 rounded-lg shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 w-full max-w-2xl mx-auto h-96 flex items-center justify-center">
                  <p class="text-xl text-gray-700 text-center">
                   In Egypt, significant cultural sites, including those in Alexandria, are particularly vulnerable to climate change impacts, which threaten their structural integrity and cultural significance (Elhaddad, 2022).
                  </p>
                </div>
              </div>

              <!-- Slide 4 -->
            

<div class="swiper-slide">
                <div class="bg-gray-100 p-8 rounded-lg shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 w-full max-w-2xl mx-auto h-96 flex items-center justify-center">
                  <p class="text-xl text-gray-700 text-center">
                    The deterioration of air quality and pollution further exacerbates the chemical stress on built heritage, causing accelerated decay (Bonazza et al., 2020).
                  </p>
                </div>
              </div>

              <div class="swiper-slide">
                <div class="bg-gray-100 p-8 rounded-lg shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 w-full max-w-2xl mx-auto h-96 flex items-center justify-center">
                  <p class="text-xl text-gray-700 text-center">
                    An analysis indicates that cultural heritage sites are experiencing structural damages from freeze/thaw cycles and moisture penetration, with long-term implications for preservation (Harkin et al., 2020).
                  </p>
                </div>
              </div>

              <!-- Slide 5 -->
<div class="swiper-slide references-slide">
    <div class="bg-gray-100 p-8 rounded-lg shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 w-full max-w-2xl mx-auto h-96 flex flex-col items-center justify-center">
        <!-- Header -->
        <h3 class="text-2xl font-bold mb-4 text-gray-800">References</h3>
        <!-- Content -->
        <p class="text-gray-700 text-center references-text">
            Elhaddad, A. E. A. (2022). Addressing the impacts of climate change on world heritage sites in Egypt (Master's thesis). International School of Urban Sciences, The University of Seoul. Retrieved from <a href="https://www.academia.edu/115554316/Addressing_the_Impacts_of_Climate_Change_on_World_Heritage_Sites_in_Egypt" class="text-blue-500 hover:text-blue-700 underline">https://www.academia.edu/115554316/Addressing_the_Impacts_of_Climate_Change_on_World_Heritage_Sites_in_Egypt</a><br><br>
            Bonazza, A. (2023). Risk to world heritage sites across the Mediterranean from rising sea levels under climate change. Retrieved March 14, 2025, from <a href="https://stories.ecmwf.int/risks-to-world-heritage-sites-across-the-mediterranean-from-rising-sea-levels-under-climate-change/index.html" class="text-blue-500 hover:text-blue-700 underline">https://stories.ecmwf.int/risks-to-world-heritage-sites-across-the-mediterranean-from-rising-sea-levels-under-climate-change/index.html</a><br><br>
            Harkin, D. V., Davies, M., & Hyslop, E. (2020). Impacts of climate change on cultural heritage. MCCIP Science Review, 16, 24-39. <a href="https://www.mccip.org.uk/" class="text-blue-500 hover:text-blue-700 underline">https://www.mccip.org.uk/</a>
        </p>
    </div>
</div>
              
            </div>
            

            <!-- Pagination as Cards -->
            <div class="swiper-pagination-cards mt-8"></div>

            <!-- Custom Navigation Buttons -->
            <div class="swiper-custom-nav">
              <div class="swiper-custom-button swiper-custom-button-prev">←</div>
              <div class="swiper-custom-button swiper-custom-button-next">→</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Gallery Section -->
      <section id="gallery" class="bg-black text-white py-12 mb-20">
        <div class="container mx-auto px-4">
          <h2 class="text-4xl font-bold mb-8 text-center">Gallery</h2>
          <div class="flex flex-wrap justify-center gap-8">
            <!-- Card 1 -->
            <div class="card">
              <div class="image-box">
                <img src="../assets/image1.jpeg" alt="Gallery image 1" />
              </div>
              <div class="content">
                <p>Gallery photo 1: A photo taken in Egypt, on June 1, 2023, illustrating the significant impact of a severe sandstorm</p>
              </div>
            </div>

            <!-- Card 2 -->
            <div class="card">
              <div class="image-box">
                <img src="../assets/image2.jpeg" alt="Gallery image 2" />
              </div>
              <div class="content">
                <p>Gallery photo 2: a photo taken in Egypt, on June 1, 2023, illustrating the significant impact of a severe dust storm</p>
              </div>
            </div>

            <!-- Card 3 -->
            <div class="card">
              <div class="image-box">
                <img src="../assets/image3.jpeg" alt="Gallery image 3" />
              </div>
              <div class="content">
                <p>Gallery photo 3: a photo taken in Egypt, Alexandria Citadel stones on November 27, 2020 illustrating the severe impact of surface erosion, weathering process physical and chemical impact on stones</p>
              </div>
            </div>


<div class="card">
              <div class="image-box">
                <img src="../assets/image4.jpeg" alt="Gallery image 4" />
              </div>
              <div class="content">
                <p>Gallery photo 4: a photo taken in Egypt, Dome of Nam Shaz Qadin, on October 22, 2024, illustrating the significant impact of human induced risks to heritage site manifested in the form of deconstruction</p>
              </div>
            </div>

            <div class="card">
              <div class="image-box">
                <img src="../assets/gallery1.jpeg" alt="Gallery image 3" />
              </div>
              <div class="content">
                <p>Gallery photo 5: A photo taken in Egypt, El sokhna, on April 6, 2025, showing the beach flooded with water due to rising sea level.</p>
              </div>
            </div>
            <div class="card">
              <div class="image-box">
                <img src="../assets/gallery2.jpeg" alt="Gallery image 3" />
              </div>
              <div class="content">
                <p>Gallery Photo 6: A photo taken in Mykonos, Greece, on 1 April, 2025, showing the water flooding.</p>
              </div>
            </div>

            <!-- Card 4 -->
            
          </div>
        </div>
      </section>

      <!-- Featured Section -->
      <section class="relative mb-20">
        <!-- Text Content -->
        <div id="featured" class="container mx-auto px-4 relative z-10">
          <div class="bg-white bg-opacity-90 p-8 rounded-lg shadow-lg mb-8">
            <h2 class="text-4xl font-bold mb-8 text-center">Tool Overview</h2>
            <p class="text-lg text-gray-700">
              The <strong>Climate Change Risk Resilience Tool</strong> facilitates climate change risk assessment by guiding users through a streamlined process. In just a few steps, users can identify climate stressors, assess their impact on heritage Outstanding Universal Values (OUVs), and generate a comprehensive PDF report. This report includes a detailed risk analysis, prioritized risks, and corresponding mitigation strategies to enhance the resilience of cultural heritage sites.
            </p>
          </div>
        </div>

        <!-- Background Image -->
        <div class="">
          <img :src="featuredImage" alt="Featured Image" class="w-full h-full object-cover" />
        </div>
      </section>

      <!-- About Section -->
      <section class="relative mb-20">
        <!-- Text Content -->
        <div id="about" class="container mx-auto px-4 relative z-10">
          <div class="bg-white bg-opacity-90 p-8 rounded-lg shadow-lg mb-8">
            <h2 class="text-4xl font-bold mb-8 text-center">Manual Overview</h2>
          </div>
        </div>

        <!-- Background Image -->
        <div class="">
          <img :src="manual" alt="Featured Image" class="w-full h-full object-cover" />
        </div>
        <div id="about" class="container mx-auto px-4 relative z-10">
          <div class="bg-white bg-opacity-90 p-8 rounded-lg shadow-lg mb-8">
            <div class="text-center mt-8">
              <BlobButton id="home-btn2" inverted padding="20px 30px" @click="start">START YOUR RISK ASSESSMENT</BlobButton>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer id="contact" class="bg-black text-white py-8">
      <div class="container mx-auto px-4">
        <div class="flex flex-col md:flex-row justify-between items-center">
          <div class="text-center md:text-left mb-4 md:mb-0">
            <p>© 2025 Smart Solution io . All rights reserved.</p>
          </div>
          <div class="flex space-x-4">
            <div class="text-2xl w-15 font-bold font-mono"><img :src="logo2" alt="Logo2" />
              <span class="text-2xl font-bold font-mono">CCRR</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Swiper from "swiper";
import "swiper/swiper-bundle.css"; // تأكد من استيراد أنماط Swiper
import BlobButton from "../components/Button.vue"; // تأكد من المسار الصحيح
import logo from '../assets/logodark.svg';
import logo2 from '../assets/logolight.svg';
import imageSrc from '../assets/home.jpeg';
import featuredImage from '../assets/benifets.jpeg';
import home from '../assets/download.png';
import manual from '../assets/manual.jpeg';

const router = useRouter();

// Methods
const start = () => {
  router.push("/form");
  localStorage.clear();
};

// GSAP ScrollTrigger Initialization
onMounted(() => {
  gsap.registerPlugin(ScrollTrigger);

  // تحديد جميع الأقسام ما عدا الأخير
  const sections = document.querySelectorAll("section");
  const sectionsExceptLast = Array.from(sections).slice(0, -1); // استبعاد القسم الأخير

  // تطبيق تأثير fade-in على جميع الأقسام ما عدا الأخير
  sectionsExceptLast.forEach((section) => {
    gsap.from(section, {
      opacity: 0,
      y: 100,
      duration: 1,
      scrollTrigger: {
        trigger: section,
        start: "top 80%", // يبدأ التأثير عندما يصل الجزء العلوي من العنصر إلى 80% من الشاشة
        end: "top 20%",   // ينتهي التأثير عندما يصل الجزء العلوي من العنصر إلى 20% من الشاشة
        toggleActions: "play none play none", // التأثير يعمل عند التمرير لأسفل وأعلى
      },
    });
  });

  // Initialize Swiper
  const swiper = new Swiper(".swiper-container", {
    loop: true,
    pagination: {
      el: ".swiper-pagination-cards",
      clickable: true,
      renderBullet: function (index, className) {
        return `
          <div class="${className} swiper-pagination-card">
            <div class="card-content">
              <span>Slide ${index + 1}</span>
            </div>
          </div>
        `;
      },
    },
    autoplay: {
      delay: 5000, // تغيير الشريحة كل 5 ثواني
      disableOnInteraction: false, // الاستمرار في التشغيل التلقائي حتى بعد التفاعل
    },
    effect: "coverflow", // تأثير Coverflow
    coverflowEffect: {
      rotate: 30, // درجة الدوران
      stretch: 0,
      depth: 100, // العمق
      modifier: 1,
      slideShadows: true, // إظهار الظلال
    },
    grabCursor: true, // تغيير شكل المؤشر عند التمرير
  });

  // Custom Navigation Buttons
  const prevButton = document.querySelector('.swiper-custom-button-prev');
  const nextButton = document.querySelector('.swiper-custom-button-next');

  prevButton.addEventListener('click', () => {
    swiper.slidePrev();
  });

  nextButton.addEventListener('click', () => {
    swiper.slideNext();
  });

  // Smooth scroll for navigation links
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
</script>

<style>
/* Global styles */
html {
  scroll-behavior: smooth;
}
@keyframes animate {
  to {
    background-position: 200%;
  }
}

.animated-background {
  background-image: url('../assets/download.png');
  background-size: 200% auto;
  -webkit-mask-composite: xor;
  background-clip: text;
  mask-composite: exclude;
  color: transparent;
  animation: animate 15s linear infinite;
}
body {
  font-family: "Playfair Display", serif;
  scroll-behavior: smooth;
  margin: 0;
  overflow-x: hidden;
}

#home {
  height: 100vh;
  width: 100vw;
}

#home-btn {
  z-index: 1;
  position: relative;
  margin: 0 10px;
  text-align: center;
  text-transform: uppercase;
  color: black;
  font-size: 16px;
  font-weight: bold;
  background-color: transparent;
  outline: none;
  border: none;
  transition: color 0.5s, border 0.5s;
  cursor: pointer;
}

#home-btn:before {
  content: "";
  z-index: 1;
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  border: 2px solid orange;
  transition: border 0.5s;
}

#home-btn:after {
  content: "";
  z-index: -2;
  position: absolute;
  left: 3px;
  top: 3px;
  width: 100%;
  height: 100%;
  transition: all 0.3s 0.2s;
}
#home-btn:hover {
  color: orange;
  border-radius: 30px;
}

#home-btn:hover:before {
  border: 2px solid black !important; /* تأكد من أن border يبقى أسود */
}
#home-btn2 {
  z-index: 1;
  position: relative;
  margin: 0 10px;
  text-align: center;
  text-transform: uppercase;
  color: orange;
  font-size: 16px;
  font-weight: bold;
  background-color: transparent;
  outline: none;
  border: none;
  transition: color 0.5s, border 0.5s;
  cursor: pointer;
}

#home-btn2:before {
  content: "";
  z-index: 1;
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  border: 2px solid orange;
  transition: border 0.5s;
}

#home-btn2:after {
  content: "";
  z-index: -2;
  position: absolute;
  left: 3px;
  top: 3px;
  width: 100%;
  height: 100%;
  transition: all 0.3s 0.2s;
}
#home-btn2:hover {
  color: orange;
  border-radius: 30px;
}

#home-btn2:hover:before {
  border: 2px solid black !important; /* تأكد من أن border يبقى أسود */
}
header img {
  height: 80px;
}
.card {
    width: 400px;
    aspect-ratio: 1 / 0.7;
    border-radius: 8px;
    position: relative;
    cursor: pointer;
    overflow: hidden; /* لإخفاء أي محتوى يخرج عن حدود البطاقة */
}

.card .image-box {
    width: 100%;
    height: 100%;
    border-radius: inherit;
}

.card .image-box img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 90%;
    border-radius: inherit;
    transition: 0.5s ease-in-out;
}

.card::after {
    content: "";
    position: absolute;
    inset: 0;
    border: 2px solid white;
    border-radius: inherit;
    opacity: 0;
    transition: 0.4s ease-in-out;
}

.card:hover img {
    filter: grayscale(1) brightness(0.4);
}

.card:hover::after {
    opacity: 1;
    inset: 20px;
}

.content {
    width: 80%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: white;
    text-align: center;
    opacity: 0;
    transition: opacity 0.4s ease-in-out;
}

.card:hover .content {
    opacity: 1;
}

/* Swiper Styles */
.swiper-container {
  width: 100%;
  height: auto;
  margin-top: 20px;
  position: relative;
}

.swiper-slide {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: transparent;
  border-radius: 8px;
  padding: 20px;
  transition: transform 0.3s ease;
}

.swiper-slide:hover {
  transform: scale(1.05); /* تكبير الشريحة عند التمرير فوقها */
}

/* تصميم البطاقات */
/* تصميم الـ Cards في قسم Glimpse of Climate Change Impacts */
.swiper-slide div {
  background-color: #f9fafb;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  transition: all 0.5s ease;
  width: 100%;
  max-width: 800px; /* زيادة عرض الـ card */
  height: 400px; /* زيادة ارتفاع الـ card */
  margin: 0 auto;
  border: 1px solid rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
}

.swiper-slide div:hover {
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.3);
  transform: scale(1.05);
}

.swiper-slide div p {
  font-size: 1.25rem; /* زيادة حجم الخط */
  line-height: 1.6; /* زيادة تباعد الأسطر */
  text-align: center;
}

/* Pagination as Cards */
.swiper-pagination-cards {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
}

.swiper-pagination-card {
  width: 80px;
  height: 60px;
  background-color: #f09636;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.3s ease, background-color 0.3s ease;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.swiper-pagination-card:hover {
  transform: scale(1.1);
  background-color: #e0852e;
}

.swiper-pagination-card .card-content {
  color: white;
  font-size: 14px;
  font-weight: bold;
}

/* Custom Navigation Buttons */
.swiper-custom-nav {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  transform: translateY(-50%);
  width: 100%;
  display: flex;
  justify-content: space-between;
  z-index: 10;
  padding: 0 20px; /* تقريب الأزرار من الـ cards */
}

.swiper-custom-button {
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  font-size: 28px;
  color: #f09636;
  transition: all 0.3s ease;
}

.swiper-custom-button:hover {
  background-color: #f09636;
  color: white;
  transform: scale(1.1);
}

/* Animation for Cards */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.swiper-slide {
  animation: fadeInUp 0.8s ease-out;
}
.references-slide .references-text {
    font-size: 0.875rem;
    line-height: 1.5;
    overflow-y: auto; /* إضافة شريط تمرير عند الحاجة */
    max-height: 80%; /* تأكد من أن النص لا يتجاوز ارتفاع الكارت */
}
</style>