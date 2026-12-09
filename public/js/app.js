import lastCourses from "./courses.js";
let $=document
let secondsElems = $.querySelector(".seconds")
let minutesElems = $.querySelector(".minutes")
let hoursElems = $.querySelector(".hours")
let daysElems = $.querySelector(".days")
const menuMobile=$.querySelector(".menu-mobile")
const menuMobileIcon=$.querySelector(".mobile-menu-icon")
const overLay=$.querySelector(".overLay")
const lastCoursesContainer=$.querySelector(".courses-container")
const mobileRegex = /^09\d{9}$/;

// timer
let date = new Date()
let countDownDate = date.getTime() + (200 * 24 * 60 * 60 * 1000);
let timer = setInterval(() => {

    let now = new Date().getTime()

    let distance = countDownDate - now;

    let days = Math.floor(distance / (1000 * 60 * 60 * 24));

    let hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );

    let minutes = Math.floor(
        (distance % (1000 * 60 * 60)) / (1000 * 60)
    );

    let seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    secondsElems.innerHTML = String(seconds).padStart(2, "0")
    minutesElems.innerHTML = String(minutes).padStart(2, "0")
    hoursElems.innerHTML = String(hours).padStart(2, "0")
    daysElems.innerHTML = String(days).padStart(2, "0")

    if (distance <= 0) {
        clearInterval(timer);
    }

}, 1000)
// finish timer
lastCourses.forEach(course=>{
    lastCoursesContainer.insertAdjacentHTML("beforeend",
        `
        <div class="course rounded-xl bg-white shadow-xl ">
            <div>
              <img class="w-full rounded-xl overflow-hidden" src="${course.src}" alt="">
            </div>
            <div class="destials-corse p-3 md:p-5">
              <p class="coursde-title text-xs sm:text-sm font-vazirMedium">
             ${course.title}
            </p>
            <p class="description-course text-xs/5 sm:text-xs/6 my-4 font-vazirMedium text-gray-600 line-clamp-2 ">
              دوره سکوی پرتاب به دنیای برنامه‌ نویسی سبزلرن؛ یک نقشه راه یادگیری برنامه نویسی و دوره شروع برنامه نویسی رایگان است که با شاخه‌ها و فرصت‌های شغلی آشنا می‌شوید.
            </p>
            <!-- teacher and rate -->
            <div class="justify-between-custom mt-5">
              <a href="" class="flex-center gap-x-1">
                <img class="w-6 h-6 rounded-full" src="./public/imgs/omidsaraei.webp" alt="">
                <span class="text-xs text-gray-500 font-vazirlight font-semibold">حمیدرضا عبادی</span>
              </a>
              <!-- rate -->
                 <div class="flex-center gap-x-1">
                  <span class="font-vazirNumber text-gray-700 text-sm">5</span>
                  <div class="text-yellow-500">
                    <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" class="iconify iconify--bold group-[.horizontal]:max-sm:size-3.5 size-4 sm:size-4.5 text-yellow-90" style="font-size:1rem;" width="1em" height="1em" viewBox="0 0 32 32"><g fill="none"><path d="M15.9995 3.16667C16.6651 3.16667 17.3868 3.63303 17.9937 4.71941L18.1138 4.94499L20.4058 9.54265V9.54362C20.544 9.82009 20.7606 10.0721 21.0054 10.2858L7.62646 23.6657L8.14014 21.446L8.14111 21.443C8.2375 21.0137 8.19365 20.5293 8.0708 20.0993C7.96344 19.7235 7.78265 19.3449 7.53174 19.0485L7.42041 18.9264L4.18018 15.6862C3.23293 14.7389 2.97228 13.8478 3.18213 13.1696C3.4058 12.4889 4.13048 11.9183 5.45654 11.693L5.45557 11.6921L9.61572 10.9997L9.62061 10.9987C10.0161 10.9284 10.4197 10.728 10.7554 10.4821C11.0489 10.267 11.3269 9.99052 11.5161 9.6823L11.5913 9.54753L11.5942 9.54265L13.8862 4.94499C14.5164 3.69748 15.2897 3.1669 15.9995 3.16667Z" fill="currentColor" stroke="currentColor"></path>
                     <path d="M23.2998 12.0737C23.7695 11.604 24.4179 11.3771 25.0537 11.4477L25.1807 11.4663H25.1836L26.5293 11.6919V11.6928C27.7729 11.904 28.488 12.4189 28.7568 13.0434L28.8047 13.1694C29.0015 13.8051 28.7849 14.6283 27.9766 15.5092L27.8066 15.686L27.8057 15.687L24.5801 18.9262C24.2662 19.2401 24.0439 19.6721 23.9199 20.104C23.797 20.5325 23.756 21.0133 23.8594 21.4438V21.4448L24.7793 25.4585V25.4594C25.154 27.0745 24.8636 28.0459 24.2949 28.4604C24.058 28.631 23.7634 28.727 23.3867 28.727C22.8261 28.727 22.1147 28.5154 21.2812 28.0229H21.2803L17.375 25.7036L17.373 25.7026L17.2178 25.6196C16.8462 25.4418 16.4119 25.3637 16 25.3637C15.5881 25.3637 15.1538 25.4418 14.7822 25.6196L14.627 25.7016L14.625 25.7036L10.7207 28.0219C9.28296 28.8638 8.26851 28.8764 7.70996 28.4643H7.71094C7.561 28.3535 7.43497 28.2151 7.33301 28.0395L23.2998 12.0737Z" fill="currentColor" stroke="currentColor"></path></g></svg>
                  </div>
                 </div>
            </div>
                  
            </div>
           </div>
        `
    )
})
// show menu mobile
const showMobileMenu=()=>{
    menuMobile.classList.remove(
        "opacity-0",
        "invisible",
        "translate-x-full"
    );

     menuMobile.classList.add(
        "visible",
        "opacity-100",
        "translate-x-0"
    );
    overLay.classList.remove("hidden")
}
const hideMenuMobile=()=>{
     menuMobile.classList.remove(
        "visible",
        "opacity-100",
        "translate-x-0"
    );
    menuMobile.classList.add(
        "opacity-0",
        "invisible",
        "translate-x-full"
    );

    
    overLay.classList.add("hidden")
}
menuMobileIcon.addEventListener("click",showMobileMenu)
overLay.addEventListener("click",hideMenuMobile)
