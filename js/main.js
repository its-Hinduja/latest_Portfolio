(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Navbar on scrolling
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.navbar').fadeIn('slow').css('display', 'flex');
        } else {
            $('.navbar').fadeOut('slow').css('display', 'none');
        }
    });


    // Smooth scrolling on the navbar links
    $(".navbar-nav a, .btn[href^='#']").on('click', function (event) {
        if (this.hash !== "") {
            event.preventDefault();
            
            $('html, body').stop().animate({
                scrollTop: $(this.hash).offset().top - 45
            }, 500, 'easeInOutExpo');
            
            if ($(this).parents('.navbar-nav').length) {
                $('.navbar-nav .active').removeClass('active');
                $(this).closest('a').addClass('active');
            }

            // Auto-close mobile navbar menu on link click
            if ($('#navbarCollapse').hasClass('show')) {
                $('#navbarCollapse').collapse('hide');
            }
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').stop().animate({scrollTop: 0}, 500, 'easeInOutExpo');
        return false;
    });
    

    // Typed Initiate
    if ($('.typed-text-output').length == 1) {
        var typed_strings = $('.typed-text').text();
        var typed = new Typed('.typed-text-output', {
            strings: typed_strings.split(', '),
            typeSpeed: 100,
            backSpeed: 20,
            smartBackspace: false,
            loop: true
        });
    }


    // Modal Video
    var $videoSrc;
    $('.btn-play').click(function () {
        $videoSrc = $(this).data("src");
    });
    console.log($videoSrc);
    $('#videoModal').on('shown.bs.modal', function (e) {
        $("#video").attr('src', $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
    })
    $('#videoModal').on('hide.bs.modal', function (e) {
        $("#video").attr('src', $videoSrc);
    })


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Skills
    $('.skill').waypoint(function () {
        $('.progress .progress-bar').each(function () {
            $(this).css("width", $(this).attr("aria-valuenow") + '%');
        });
    }, {offset: '80%'});


    // Project Details Modal Handling
    $('.project-info-btn').on('click', function () {
        var btn = $(this);
        
        // Retrieve data from button attributes
        var title = btn.data('title');
        var image = btn.data('image');
        var description = btn.data('description');
        var tech = btn.data('tech');
        var url = btn.data('url');
        
        // Populate Modal
        $('#modalProjectTitle').text(title);
        $('#modalProjectImage').attr('src', image);
        $('#modalProjectDescription').text(description);
        $('#modalProjectTech').text(tech);
        
        // Handle URL
        if(url && url !== "#" && url !== "") {
            $('#modalProjectUrl').attr('href', url);
            $('#modalProjectUrlWrapper').show();
        } else {
            $('#modalProjectUrlWrapper').hide();
        }
    });


    // Portfolio isotope and filter
    var portfolioIsotope = $('.portfolio-container').isotope({
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
    });
    $('#portfolio-flters li').on('click', function () {
        $("#portfolio-flters li").removeClass('active');
        $(this).addClass('active');

        portfolioIsotope.isotope({filter: $(this).data('filter')});
    });




    // Live Coding Typewriter Animation
    const liveCodeFiles = [
        {
            name: "developer.js",
            html: `<span class="keyword">const</span> developer = {
  name: <span class="string">'Hinduja'</span>,
  roles: [
    <span class="string">'Fullstack Developer'</span>,
    <span class="string">'Software Engineer'</span>,
    <span class="string">'Web Designer'</span>,
    <span class="string">'Frontend Developer'</span>,
    <span class="string">'Backend Developer'</span>
  ],
  stack: <span class="string">'MERN Stack'</span>,
  database: <span class="string">'MongoDB'</span>,
  frameworks: [<span class="string">'Express'</span>, <span class="string">'React'</span>, <span class="string">'Node'</span>]
};`
        },
        {
            name: "BackendService.java",
            html: `<span class="keyword">public class</span> <span class="property">BackendService</span> {
  <span class="keyword">private</span> String developer = <span class="string">"Hinduja"</span>;
  <span class="keyword">private</span> String[] expertise = {
    <span class="string">"Java Full Stack"</span>,
    <span class="string">"Spring Boot"</span>,
    <span class="string">"Microservices"</span>
  };

  <span class="keyword">public void</span> <span class="property">deployCode</span>() {
    System.out.println(<span class="string">"Deploying to Production..."</span>);
  }
}`
        },
        {
            name: "marketing.py",
            html: `<span class="keyword">class</span> <span class="property">DigitalMarketing</span>:
    <span class="keyword">def</span> <span class="property">__init__</span>(self):
        self.expert = <span class="string">"Hinduja"</span>
        self.focus_areas = [
            <span class="string">"SEO & SEM Optimization"</span>,
            <span class="string">"Growth Strategy"</span>,
            <span class="string">"Python Full Stack"</span>
        ]
        self.knowledge = <span class="string">"Digital Marketing"</span>`
        }
    ];

    let currentFileIndex = 0;

    function playLiveCoding() {
        const liveCodeEl = document.getElementById('live-code');
        const fileNameEl = document.getElementById('terminal-file-name');
        if (!liveCodeEl || !fileNameEl) return;

        const currentFile = liveCodeFiles[currentFileIndex];
        fileNameEl.textContent = currentFile.name;
        
        let htmlContent = currentFile.html;
        let index = 0;
        let currentHTML = "";
        
        liveCodeEl.innerHTML = '<span class="console-cursor"></span>';
        
        function typeChar() {
            if (index < htmlContent.length) {
                if (htmlContent.charAt(index) === '<') {
                    let tagEnd = htmlContent.indexOf('>', index);
                    if (tagEnd !== -1) {
                        currentHTML += htmlContent.substring(index, tagEnd + 1);
                        index = tagEnd + 1;
                    } else {
                        currentHTML += htmlContent.charAt(index);
                        index++;
                    }
                } else if (htmlContent.charAt(index) === '&') {
                    let entityEnd = htmlContent.indexOf(';', index);
                    if (entityEnd !== -1) {
                        currentHTML += htmlContent.substring(index, entityEnd + 1);
                        index = entityEnd + 1;
                    } else {
                        currentHTML += htmlContent.charAt(index);
                        index++;
                    }
                } else {
                    currentHTML += htmlContent.charAt(index);
                    index++;
                }
                
                liveCodeEl.innerHTML = currentHTML + '<span class="console-cursor"></span>';
                
                // Random delay for human-like typing speed
                let randomDelay = Math.random() * 40 + 20;
                setTimeout(typeChar, randomDelay);
            } else {
                // Pause at completion
                setTimeout(nextFile, 3500);
            }
        }
        
        function nextFile() {
            currentFileIndex = (currentFileIndex + 1) % liveCodeFiles.length;
            playLiveCoding();
        }
        
        setTimeout(typeChar, 500);
    }

    // Initialize coding animation on DOM load
    $(document).ready(function() {
        playLiveCoding();
    });

    // Contact Form Integration with EmailJS
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Validate form
            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            const submitBtn = document.getElementById('submitBtn');
            const submitText = document.getElementById('submitText');
            const submitLoading = document.getElementById('submitLoading');
            const formMessage = document.getElementById('formMessage');

            // Show loading state
            submitBtn.disabled = true;
            submitText.classList.add('d-none');
            submitLoading.classList.remove('d-none');
            formMessage.classList.add('d-none');
            formMessage.className = 'alert d-none'; // reset classes

            // EMAILJS CONFIGURATION
            const publicKey = "H9mdH7gCVB2nNU7jF";
            const serviceID = "service_1o8epbw";
            const templateID = "template_mh6p4kk";
            
            // Note: If you haven't initialized EmailJS globally yet:
            if (typeof emailjs !== 'undefined') {
                emailjs.init(publicKey);

                const templateParams = {
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value,
                    service: document.getElementById('service').value,
                    message: document.getElementById('message').value
                };

                emailjs.send(serviceID, templateID, templateParams)
                    .then(function(response) {
                        // Success
                        formMessage.textContent = "Your message has been sent successfully!";
                        formMessage.classList.add('alert-success');
                        formMessage.classList.remove('d-none');
                        contactForm.reset();
                    }, function(error) {
                        // Error
                        formMessage.textContent = "Oops! Something went wrong. Please try again later.";
                        formMessage.classList.add('alert-danger');
                        formMessage.classList.remove('d-none');
                        console.error('EmailJS Error:', error);
                    })
                    .finally(function() {
                        // Reset button state
                        submitBtn.disabled = false;
                        submitText.classList.remove('d-none');
                        submitLoading.classList.add('d-none');
                    });
            } else {
                formMessage.textContent = "EmailJS script is not loaded properly.";
                formMessage.classList.add('alert-danger');
                formMessage.classList.remove('d-none');
                submitBtn.disabled = false;
                submitText.classList.remove('d-none');
                submitLoading.classList.add('d-none');
            }
        });
    }

})(jQuery);

