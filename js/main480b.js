/* *******************************************************
 * filename : main.js
 * description : 메인에만 사용되는 JS
 * date : 2022-08-08
******************************************************** */
// fadeIn
$(".ms-preloader").animate({"opacity":"0"},1300,"easeInOutCubic",function  () {
	$(".ms-preloader").css("visibility", "hidden");
});
// default
followMousePointer();

setTimeout(function  () {
	addClassName($("body"), "active");
},800);

gsap.registerPlugin(ScrollTrigger);    

var sections = document.querySelectorAll('[main-data-scroll]');
sections.forEach(function (section, index) {
	ScrollTrigger.create({
		trigger: section,
		id: index + 1,
		start: '0% 70%',
		end: '60% 10%',
		scrub: 1,
		onEnter: function () {
			animateSection(index);
		},
		onLeaveBack : function () {
            animateSection(index - 1);
		},
		toggleClass: {targets: section, className: "active-item"},
	});
});

function animateSection(index) {
    if (index < 0 || index >= sections.length) return;

    gsap.to(sections[index].querySelector('.main-value-inner'), {
        translateY: '0rem',
        duration: 1,
        ease: "power2.out",
    });
    gsap.to(sections[index].querySelector('.main-value-bg'), {
		scaleX: 1.1, 
        opacity: 1,
        duration: 1,
        ease: "power2.out",
    });
	gsap.to(sections[index].querySelector('.main-value-basis'), {
		scaleX: 1.1, 
        duration: 1,
        ease: "power2.out",
    });
    gsap.to(sections[index].querySelector('.main-value-tit'), {
		fontSize: "8rem",
        top: "50%", 
		translateY: '-50%',
		color: "rgba(255,255,255,1)",
        duration: 1,
        ease: "power2.out",
    });
	gsap.to(sections[index].querySelector('.main-value-txt'), {
		fontSize: "2.4rem",
		scale: 1.0,
		duration: 1,
		ease: "power2.out",
	});

    if (index - 1 >= 0) {
        gsap.to(sections[index - 1].querySelector('.main-value-inner'), {
            translateY: '-11rem',
            duration: 1,
            ease: "power2.out",
        });
        gsap.to(sections[index - 1].querySelector('.main-value-bg'), {
            scaleX: 1.0, 
			opacity: 0.8,
            duration: 1,
            ease: "power2.out",
        });
		gsap.to(sections[index - 1].querySelector('.main-value-basis'), {
            scaleX: 1.0, 
            duration: 1,
            ease: "power2.out",
        });
		gsap.to(sections[index - 1].querySelector('.main-value-tit'), {
            fontSize: "4rem",    
            top: "5rem",         
            color: "rgba(255,255,255,0.25)",  
            translateY: '-30%',       
            duration: 1,
            ease: "power2.out",
        });
		gsap.to(sections[index - 1].querySelector('.main-value-txt'), {
            //fontSize: "1.8rem",     
			scale: 0, 
            duration: 1,
            ease: "power2.out",
        });
    }
	if (index - 2 >= 0) {
        gsap.to(sections[index - 2].querySelector('.main-value-inner'), {
            translateY: '-22rem',
            duration: 1,
            ease: "power2.out",
        });
        gsap.to(sections[index - 2].querySelector('.main-value-bg'), {
            scaleX: 1.0, 
			opacity: 0.15,
            duration: 1,
            ease: "power2.out",
        });
		gsap.to(sections[index - 2].querySelector('.main-value-basis'), {
            scaleX: 1.0, 
            duration: 1,
            ease: "power2.out",
        });
		gsap.to(sections[index - 2].querySelector('.main-value-tit'), {
            fontSize: "4rem",    
            top: "5rem",         
            color: "rgba(255,255,255,0.25)",  
            translateY: '-30%',       
            duration: 1,
            ease: "power2.out",
        });
		gsap.to(sections[index - 2].querySelector('.main-value-txt'), {
            //fontSize: "1.8rem",  
			scale: 0,
            duration: 1,
            ease: "power2.out",
        });
    }
    if (index - 3 >= 0) {
        gsap.to(sections[index - 3].querySelector('.main-value-inner'), {
            translateY: '-33rem',
            duration: 0.4,
            ease: "power2.out",
        });
        gsap.to(sections[index - 3].querySelector('.main-value-bg'), {
            scaleX: 1.0,
			opacity: 0.35,
            duration: 1,
            ease: "power2.out",
        });
		gsap.to(sections[index - 3].querySelector('.main-value-basis'), {
            scaleX: 1.0,
            duration: 1,
            ease: "power2.out",
        });
		gsap.to(sections[index - 3].querySelector('.main-value-tit'), {
            fontSize: "4rem",    
            top: "5rem",         
            color: "rgba(255,255,255,0.25)",  
            translateY: '-30%',       
            duration: 1,
            ease: "power2.out",
        });
		gsap.to(sections[index - 3].querySelector('.main-value-txt'), {
            //fontSize: "1.8rem",   
			scale: 0,
            duration: 1,
            ease: "power2.out",
        });
    }
    if (index - 4 >= 0) {
        gsap.to(sections[index - 4].querySelector('.main-value-inner'), {
            translateY: '-33rem',
            duration: 1,
            ease: "power2.out",
        });
        gsap.to(sections[index - 4].querySelector('.main-value-bg'), {
            scaleX: 1.0,
			opacity: 0.15,
            duration: 1,
            ease: "power2.out",
        });
		gsap.to(sections[index - 4].querySelector('.main-value-basis'), {
            scaleX: 1.0,
            duration: 1,
            ease: "power2.out",
        });
		gsap.to(sections[index - 4].querySelector('.main-value-tit'), {
            fontSize: "4rem",    
            top: "5rem",         
            color: "rgba(255,255,255,0.25)",  
            translateY: '-30%',       
            duration: 1,
            ease: "power2.out",
        });
		gsap.to(sections[index - 4].querySelector('.main-value-txt'), {
            //fontSize: "1.8rem",    
			scale: 0,
            duration: 1,
            ease: "power2.out",
        });
    }
}

window.addEventListener('resize', function () {
	ScrollTrigger.refresh();
});
$(window).on("load", function  () {
	$(".main-visual-bg-img .bg-item").first().addClass("bg-active");
});

$(document).ready(function  () {
	$(".main-visual-item").hover(function  () {
		$(".main-visual-item").removeClass("active");
		$(this).addClass("active");
		$(".main-visual-bg-img .bg-item").removeClass("bg-active");
		$(".main-visual-bg-img .bg-item").eq($(this).index()).addClass("bg-active");
	});

	/* ************************
	* Func : 메인 비주얼 높이 설정 및 slick 슬라이드
	* slick.js , getWindowWidth(), getWindowHeight() 필요
	************************ */
	// 메인 비주얼 높이값 설정
	if ($.exists('#mainVisual.full-height')) {
		mainVisualHeight();
		$(window).on('resize', mainVisualHeight);

		function mainVisualHeight () {
			var visual_height = getWindowHeight();
			$("#mainVisual").height(visual_height);
		}
	}

	// 메인 비주얼 고정 텍스트 Active
	if ($.exists('.main-visual-fixed-txt-con')) {
		addClassName($(".main-visual-fixed-txt-con"), "active-item");
	}

	/* ************************
	* 사업소개 타이틀 고정
	************************ */
	function businessTriggerInit() {
		gsap.registerPlugin(ScrollTrigger);
		//Business 타이틀 고정
		ScrollTrigger.matchMedia({
			"(min-width: 801px)": function() {
				var leftHeight = $(".main-business-left-inner").outerHeight();
				var rightHeight = $(".main-business-list").height();
				ScrollTrigger.create({
					trigger: ".main-business-left-inner",
					scrub: true,
					pin: true,
					start: () => "top top",
					end: () => "+=" + (rightHeight - leftHeight),
					invalidateOnRefresh: true,
				});
			}
		});
		
		window.addEventListener("resize", ScrollTrigger.update);
	}

	businessTriggerInit();

	/* ************************
	* Func : 메인 Change the World 아코디언
	************************ */
	$(".main-value-item").on("click",function  () {
		var valueIndex = $(this).index()+1;
		//console.log(valueIndex+1);
		$(".main-value-list").removeClass("active1 active2 active3 active4").addClass("active"+valueIndex);
		//$(".main-value-list .main-value-item").not($(this)).removeClass("active");
		//$(this).addClass("active");
	});

	/* ************************
	* Func : 메인 What's On? 슬라이드
	************************ */
	var $mainCustomerList = $(".main-customer-list");
	var $mainCustomerItem = $mainCustomerList.find(".main-customer-item");
	var $mainCustomerControls = $(".main-customer-controls");
	var $mainCustomerLoadingBar = $mainCustomerControls.find(".progressbar em");
	var $mainCustomerCurrent = $mainCustomerControls.find(".pagination .current");
	var $mainCustomerTotal = $mainCustomerControls.find(".pagination .total");
	var mainCustomerLength = $mainCustomerItem.length;

	var mainCustomerSwiper = new Swiper(".main-customer-wrapper", {
		slidesPerView:1,
        spaceBetween: 30,
		speed: 1200,
		loop: true,
		loopAdditionalSlides: 1,
		watchSlidesVisibility: true,
		navigation: {
			prevEl: ".main-customer-controls .arrow-prev",
			nextEl: ".main-customer-controls .arrow-next",
        },
		breakpoints: {
			800: {
				slidesPerView: 3,
				spaceBetween: 60,
			},
        },
		on: {
			init : function  () {
				$mainCustomerTotal.text("0"+mainCustomerLength);
				var $swiper_active = $('.main-customer-list .swiper-slide-active');
				var $swiper_next = $('.main-customer-list .swiper-slide-next');
				$swiper_active.next().addClass('opa-80');
				$swiper_next.next().addClass('opa-60');

				$mainCustomerItem.eq(0).addClass("active-item");
			},
			transitionStart: function() {
				var $swiper_next = $('.main-customer-list .swiper-slide-next');
				var $swiper_slide = $('.main-customer-list .swiper-slide');
				var $swiper_active = $('.main-customer-list .swiper-slide-active');
				$swiper_slide.removeClass('opa-100 opa-80 opa-60');
				$swiper_active.addClass('opa-100');
				$swiper_active.next().addClass('opa-80');
				$swiper_next.next().addClass('opa-60');
			},
			slideChangeTransitionStart : function(){
				var cur_idx = $(this.slides[this.activeIndex]).data("swiper-slide-index");
				
				// Counter
				//console.log(cur_idx,mainCustomerLength);
				//console.log(cur_idx);
				if (cur_idx != 0) {
					$mainCustomerItem.eq(cur_idx).addClass("active-item");
				}else {					
					$(".main-customer-item[data-swiper-slide-index='0']").addClass("active-item");
				}
				$mainCustomerCurrent.text("0"+(cur_idx+1));
		
				// Loading Motion
				TweenMax.killTweensOf($mainCustomerLoadingBar);
				TweenMax.set($mainCustomerLoadingBar, { width: "0%" });
				TweenMax.to($mainCustomerLoadingBar, 2500 / 1000, { width: "100%" });
			},
		},
    });
	if ($.exists('.main-customer-wrapper')) {
		$(".main-customer-wrapper").waypoint(function(direction) {
			if ( direction ===  "down" ) {
				mainCustomerSwiper.autoplay.start()
			}
		},
		{
			triggerOnce: true,
			offset: startOffset
		});
	}	

	/* ************************
	* Func : 메인 핵심가치 슬라이드
	************************ */
	var mainValueSwiper = new Swiper(".main-value-wrapper-JS", {
		slidesPerView:1,
        spaceBetween: 30,
		speed: 1200,
		loop: true,
		loopAdditionalSlides: 1,
    });
});

/* ************************
* Func : mouse pointer 모션
************************ */
function followMousePointer () {
	var $mouse_follow_btn = $(".mouse-pointer");
	$("body").on('mousemove', function (e){
		$mouse_follow_btn.addClass("active is-moving");
		var sxPos = e.pageX / $(this).width() * 100 - 50;
		var syPos = e.pageY / $(this).height() * 100 - 50;
		
		TweenMax.to($mouse_follow_btn, 2, {
			x: e.clientX,
			y: e.clientY,
			ease: Expo.easeOut,
			duration: 1
		});
	});

	$("[data-mouse-pointer='view']")
		.on('mouseenter', function (e){
			$mouse_follow_btn.addClass("view");
		})
		.on('mouseleave', function (e){
			$mouse_follow_btn.removeClass("view");
		})

	$("[data-mouse-pointer='online']")
		.on('mouseenter', function (e){
			$mouse_follow_btn.addClass("online");
		})
		.on('mouseleave', function (e){
			$mouse_follow_btn.removeClass("online");
		})

	$("[data-mouse-pointer='drag']")
		.on('mouseenter', function (e){
			$mouse_follow_btn.addClass("drag");
		})
		.on('mouseleave', function (e){
			$mouse_follow_btn.removeClass("drag");
		})
}