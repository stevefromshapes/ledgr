jQuery(function() {
	
	// Mobile nav: a full-screen overlay toggled by a class, rather than a
	// slide-down panel. The nav itself stays in the markup either way, so
	// crawlers and assistants read the same links whichever state it is in.
	function setNav(open) {
		jQuery('body').toggleClass('nav-open', open);
		jQuery('.toggle-nav')
			.attr('aria-expanded', open ? 'true' : 'false')
			.attr('aria-label', open ? 'Close menu' : 'Menu');
		jQuery('.toggle-nav .screen-reader-text').text(open ? 'Close menu' : 'Menu');
	}

	jQuery(document).on('click', '.toggle-nav', function(e) {
		e.preventDefault();
		setNav(!jQuery('body').hasClass('nav-open'));
	});

	// Close on a nav link, and on Escape
	jQuery(document).on('click', '#site-nav a', function() { setNav(false); });
	jQuery(document).on('keyup', function(e) {
		if(e.key === 'Escape' && jQuery('body').hasClass('nav-open')) { setNav(false); }
	});

	// Never leave the overlay stuck open if the viewport grows past the breakpoint
	jQuery(window).on('resize', function() {
		if(window.innerWidth >= 1024 && jQuery('body').hasClass('nav-open')) { setNav(false); }
	});

	// Animate 
	jQuery.fn.isInViewport = function() {
		var elementTop = jQuery(this).offset().top;
		var elementBottom = elementTop + jQuery(this).outerHeight();
		var viewportTop = jQuery(window).scrollTop();
		// var viewportBottom = viewportTop + ((jQuery(window).height()/3)*2);
		var viewportBottom = viewportTop + ((jQuery(window).height()/2)*2);
		return elementBottom > viewportTop && elementTop < viewportBottom;
	};
	jQuery.fn.isFullInViewport = function() {
		var elementTop = jQuery(this).offset().top;
		var elementBottom = elementTop + jQuery(this).outerHeight();
		var viewportTop = jQuery(window).scrollTop();
		// var viewportBottom = viewportTop + ((jQuery(window).height()/3)*2);
		var viewportBottom = viewportTop + (jQuery(window).height());
		return elementBottom > viewportTop && elementTop < viewportBottom;
	};
	var prev_scroll_pos = 0;
	function on_scroll() {
		jQuery('.animate').each(function() {
			var this_el = jQuery(this);
			if(this_el.isInViewport() && !jQuery(this).hasClass('animated')) {
				jQuery(this).removeClass('animate').addClass('animated').addClass(this_el.data('animate'));
			}
		});
		prev_scroll_pos = jQuery(window).scrollTop();
	}
	on_scroll();
	jQuery(window).scroll(function() { on_scroll(); });

	// Parallax elements
	// Simple parallax scroll effect for your masthead elements
	window.addEventListener('scroll', function() {
	    const scrollY = window.pageYOffset;
	    
	    // Get the elements
	    const elementA = document.querySelector('.masthead-parallax-a');
	    const elementB = document.querySelector('.masthead-parallax-b');
	    const elementToolsCta = document.querySelector('.enterprise-tools-parallax');
	    
	    if (elementA && elementB) {
	        // Progress through the masthead only, clamped 0 to 1, so the shapes
	        // drift a little and then stop rather than travelling down the page
	        const masthead = elementA.closest('.page-block-masthead');
	        const mastheadHeight = masthead ? masthead.offsetHeight : window.innerHeight;
	        const progress = Math.max(0, Math.min(1, scrollY / mastheadHeight));

	        const rotateA = progress * -34;
	        const rotateB = progress * 45;
	        const moveA = progress * -150;
	        const moveB = progress * 220;

	        elementA.style.transform = `translateY(${moveA}px) rotate(${rotateA}deg)`;
	        elementB.style.transform = `translateY(${moveB}px) rotate(${rotateB}deg)`;
	    }

	    if (elementToolsCta) {
	        // Measure the parent SECTION's position, not the element's own,
	        // since the element's own rect would already include our transform
	        // from the previous tick and compound into runaway movement
	        const toolsCtaSection = elementToolsCta.closest('.page-block-enterprise-tools-with');
	        const toolsCtaTop = toolsCtaSection ? toolsCtaSection.getBoundingClientRect().top : 0;
	        const moveToolsCta = toolsCtaTop * -0.12;
	        elementToolsCta.style.transform = `translateY(${moveToolsCta}px)`;
	    }
	});

	// Optional: Throttle the scroll event for better performance
	let ticking = false;

	function updateParallax() {
	    const scrollY = window.pageYOffset;
	    
	    const elementA = document.querySelector('.masthead-parallax-a');
	    const elementB = document.querySelector('.masthead-parallax-b');
	    const elementToolsCta = document.querySelector('.enterprise-tools-parallax');
	    
	    if (elementA && elementB) {
	        const masthead = elementA.closest('.page-block-masthead');
	        const mastheadHeight = masthead ? masthead.offsetHeight : window.innerHeight;
	        const progress = Math.max(0, Math.min(1, scrollY / mastheadHeight));

	        const rotateA = progress * -34;
	        const rotateB = progress * 45;
	        const moveA = progress * -150;
	        const moveB = progress * 220;

	        elementA.style.transform = `translateY(${moveA}px) rotate(${rotateA}deg)`;
	        elementB.style.transform = `translateY(${moveB}px) rotate(${rotateB}deg)`;
	    }

	    if (elementToolsCta) {
	        const toolsCtaSection = elementToolsCta.closest('.page-block-enterprise-tools-with');
	        const toolsCtaTop = toolsCtaSection ? toolsCtaSection.getBoundingClientRect().top : 0;
	        const moveToolsCta = toolsCtaTop * -0.12;
	        elementToolsCta.style.transform = `translateY(${moveToolsCta}px)`;
	    }

	    // Section glow shapes (drawn as :before, so driven through CSS variables).
	    // Progress runs 0 to 1 as the section crosses the viewport, so each glow
	    // drifts and rotates through its own section rather than down the page
	    const glowSections = document.querySelectorAll('.page-block-enterprise-tools-grid, .page-block-enterprise-supporting-team');
	    glowSections.forEach(function(section) {
	        const rect = section.getBoundingClientRect();
	        const travel = window.innerHeight + rect.height;
	        if (travel <= 0) { return; }
	        const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / travel));
	        const centred = (progress - 0.5) * 2;
	        section.style.setProperty('--glow-shift', `${centred * -130}px`);
	        section.style.setProperty('--glow-rotate', `${centred * 28}deg`);
	    });

	    ticking = false;
	}

	// Throttled version (recommended for better performance)
	window.addEventListener('scroll', function() {
	    if (!ticking) {
	        requestAnimationFrame(updateParallax);
	        ticking = true;
	    }
	});

	// Modal
	jQuery(document).on('click', '.modal-link', function(e) {
		e.preventDefault();
		jQuery('body').addClass('modal-active');
		if(jQuery(this).attr('href') == '#join-waiting-list') {
			jQuery('.modal-form-checkboxes input').eq(0).prop('checked', false);
			jQuery('.modal-form-checkboxes input').eq(1).prop('checked', true);
		} else if(jQuery(this).attr('href') == '#get-a-demo') {
			jQuery('.modal-form-checkboxes input').eq(0).prop('checked', true);
			jQuery('.modal-form-checkboxes input').eq(1).prop('checked', false);
		}
	});
	jQuery(document).on('click', '.close-modal-window-link', function(e) {
		e.preventDefault();
		jQuery('body').removeClass('modal-active');
	});
	// jQuery(document).on('submit', '.modal-form form', function(e) {
	// 	e.preventDefault();
	// 	alert('When set up this will submit.');
	// 	jQuery(this).parent('.modal-form').parent('div').find('.modal-form-success').show();
	// 	jQuery(this).parent('.modal-form').hide();
	// });

});