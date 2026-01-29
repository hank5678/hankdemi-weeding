$(document).ready(function() {
	var ww, wh;
	var isAjaxing = false;
	var scrollEnable = true;
	var controller = new ScrollMagic.Controller();
	var imgChecker = 0;
	var inviteBackground = new inviteBackground();

	// inviteBackground.play();

	$("body").imagesLoaded().progress( doProgress ).always( doAlways );
	function doProgress( instance, image ) {
		imgChecker += 1;
		var percent = Math.floor(imgChecker / instance.images.length*100);
		TweenMax.to($("#loading .percent"), 1, {width:percent+"%"});
	}
	function doAlways() {
		TweenMax.to($("#loading"), 0.5, {opacity:0, delay:1.25, onComplete:function(){
			$("#loading").remove();
		}});
	}

	$(window).on('scroll', function(event) {
		if( $(window).scrollTop() > 0 && !$("#masthead").hasClass("blur") ) {
			$("#masthead").addClass("blur");
		}
		if( $(window).scrollTop() <= 0 && $("#masthead").hasClass("blur") ) {
			$("#masthead").removeClass("blur");
		}

	});


	$("#masthead .btn").on('click', function(event) {
		scrollEnable = false;		

		if( $(window).scrollTop() == 0 ) {
			goInvite();
		} else {
	        $('html, body').stop().animate({
	            'scrollTop': 0
	        }, 250, 'swing').promise().done(function () {
	        	setTimeout(function() {
	        		goInvite();
	        	}, 200);
	        	
	        });
		}


		
	});


	$("#invite .back").on('click', function(event) {
		leaveInvite();
	});


	function leaveInvite(goInfo) {
		
		$("#invite").removeClass("active");		
		$("#invite").removeClass("zoomIn");
		$("body").removeClass("invite");
		setTimeout(function(){
			$("#masthead").removeClass("zoomIn");
		}, 10);
		
	    $('html, body').scrollTop(0);
		setTimeout(function() {
			
			$("#masthead").removeClass("openDoor");
		}, 1000);
		setTimeout(function() {
			$("#masthead .content").addClass("active");
			$("#invite").removeClass("show");
			inviteBackground.stop();
			controller.enabled(true);
			$("#invite form").removeClass("active");
		}, 2000);
	}

	function goInvite() {
		// ga('send', 'pageview', );
		ga('send', 'pageview', 'invite');
		controller.enabled(false);
		$("#masthead .content").removeClass("active");


		// setTimeout(function() {
			$("#masthead").addClass("zoomIn");
			$("#masthead").addClass("openDoor");
			$("#invite").addClass("zoomIn");
			$("#invite").addClass("show");
			inviteBackground.play();

		// }, 250);

		setTimeout(function() {
			$("#invite form").addClass("active");
		}, 1000);

		setTimeout(function() {
			$("#invite").addClass("active");
			
			$("body").addClass("invite");
		}, 1500);
	}

	$(".input-container input").on('focus', function(event) {
		$(this).parents(".input-container").addClass("entered");
	});
	$(".input-container input").on('blur', function(event) {
		console.log( $(this).val() );
		if($(this).val().length == 0 ) {
			$(this).parents(".input-container").removeClass("entered");
		}
	});
	$("#invite-inviteType").on('change', function(event) {
		var id = Number($(this).val())+5;
		if( $(this).val() == 1 || $(this).val() == 2 ) {
			if( $(this).parents(".input-container").hasClass("selected") ) {
				$(".input-container.active").removeClass("active");
				$(".input-container").eq(id).addClass("active");
			} else {
				$(this).parents(".input-container").addClass("selected");
				
				setTimeout(function() {
					$(".input-container").eq(id).addClass("active");
				}, 200);
			}
		}
		if( $(this).val() == 3 || $(this).val() == 0) {
			$(".input-container.active").removeClass("active");
			$(this).parents(".input-container").removeClass("selected");
		}
	});


	resizeHandler();
	$(window).on('resize', resizeHandler);

	function resizeHandler() {
		ww = document.body.clientWidth;
		wh = window.innerHeight;
		var a = ww / 2 - ((wh / 950) * 280);
		var b = ww / 2 - ((wh / 950) * -270);
		$(".door-left").css("transform-origin", a + "px 50%");

		$(".door-right").css("transform-origin", b + "px 50%");
	}

	inviteEvents();
	function inviteEvents() {

		$("#invite .btn").on('click', function(event) {
			if( isAjaxing ) {
				return;
			}
			var name = $("#invite-name").val();
			var tel = $("#invite-tel").val();
			var friend = $("#invite-friend").val();
			var kidSeat = $("#invite-kidSeat").val();
			var foodType = $("#invite-foodType").val();
			var inviteType = $("#invite-inviteType").val();
			var email = $("#invite-email").val();
			var address = $("#invite-address").val();

			var data = {
				name: name,
				tel: tel,
				friend: friend,
				kidSeat: kidSeat,
				foodType: foodType,
				inviteType: inviteType,
				email: email,
				address: address
			};

			$(this).addClass("ajaxing");
			isAjaxing = true;
			$.ajax({
				url: 'api/saveData.php',
				type: 'POST',
				dataType: 'json',
				data: data,
			})
			.always(function(resp) {
				switch( resp.Code ) {
					case 200:
						alert("完成了，謝謝你參加！");
						ga('send', 'event', 'invite', 'click', 'finish');
						leaveInvite();
						break;
					case 400.1:
						alert("姓名填寫不正確");
						break;
					case 400.2:
						alert("聯絡號碼填寫不正確");
						break;
					case 400.3:
						alert("請選擇是否攜伴");
						break;
					case 400.4:
						alert("請選擇是否需要兒童座椅");
						break;
					case 400.5:
						alert("請選擇飲食習慣");
						break;
					case 400.6:
						alert("請選擇喜帖形式");
						break;
					case 400.7:
						alert("請輸入電子信箱");
						break;
					case 400.8:
						alert("請輸入地址");
						break;
					case 400.9:
						alert("您送出資料的次數過多");
						break;
				}
				isAjaxing = false;
				$("#invite .btn").removeClass("ajaxing");
			});
		});
	}


	function inviteBackground() {
		var isPlay = false;

		var ww = window.innerWidth;
		var wh = window.innerHeight;
 
 		var container;
		var camera, scene, renderer;
		var mouse = {x:0, y:0};
		var container = new THREE.Object3D();
		renderer = new THREE.WebGLRenderer({canvas: $("#invite .bg")[0]});
		renderer.setPixelRatio( window.devicePixelRatio );
		renderer.setSize( ww, wh );


		scene = new THREE.Scene();
		scene.fog = new THREE.FogExp2( 0xffffff, 0.017 );
		scene.background = new THREE.Color( 0xffffff );
		camera = new THREE.PerspectiveCamera( 80, window.innerWidth / window.innerHeight, 0.5, 3000000 );
		camera.position.set( 0, 0, 100 );
		scene.add(container);
		var geometry = new THREE.PlaneGeometry( 10, 10, 16 );
		// var material = new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: texture, transparent:true} );
		var flowerTexture = [
			new THREE.TextureLoader().load( "assets/images/flower1.png" ),
			new THREE.TextureLoader().load( "assets/images/flower2.png" ),
			new THREE.TextureLoader().load( "assets/images/flower3.png" ),
			new THREE.TextureLoader().load( "assets/images/flower4.png" ),
			new THREE.TextureLoader().load( "assets/images/flower5.png" ),
			new THREE.TextureLoader().load( "assets/images/flower6.png" ),
			new THREE.TextureLoader().load( "assets/images/flower7.png" ),
			new THREE.TextureLoader().load( "assets/images/flower8.png" ),
			new THREE.TextureLoader().load( "assets/images/flower9.png" )
		];
		var materialArr = [
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[0], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[0], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[0], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[0], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[1], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[1], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[1], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[2], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[3], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[3], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[4], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[4], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[5], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[5], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[6], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[6], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[6], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[7], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[7], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[8], transparent:true, alphaTest:0.5} ),
			new THREE.MeshBasicMaterial( {side: THREE.DoubleSide, map: flowerTexture[8], transparent:true, alphaTest:0.5} )
		]

		function createFlower(zOffset) {
			var zOffset = zOffset || 0;
			// console.log(zOffset);
			var plane = new THREE.Mesh( geometry, materialArr[Math.floor(Math.random()*materialArr.length)] );
			// var plane = new THREE.Mesh( geometry, materialArr[0] );
			container.add( plane );
			var theta = (Math.random()*Math.PI*2);
			var pos = getPoint(theta, Math.random()*40+30);
			plane.position.x = pos.x;
			plane.position.y = pos.y;
			plane.position.z = zOffset;
			plane.scale.x = plane.scale.y = Math.random()*0.3 + 0.7;
			plane.rotation.z = Math.random()*Math.PI*2;
			// TweenMax.to(plane.position, 20, {z: 110, onComplete:removePlane, onCompleteParams:[plane]});
		}

		function getPoint(theta, r) {
			var x = r *Math.sin(theta);
			var y = r *Math.cos(theta);
			return {x:x, y:y};
		}

		for( var i=0; i<10000; i++ ) {
			if( i*0.09 > 100 ) {
				break;
			}
			createFlower(i*0.09);
		}

		// var checker = 0;
		renderer.render( scene, camera );
		animate();
		function animate() {
			if( isPlay ) {
				// checker++;
				createFlower();
				TweenMax.to( camera.position, 7, {x:mouse.x * -5, y:mouse.y * 5});

				for( var i=0; i<container.children.length; i++ ) {
					container.children[i].position.z+=0.09;
					container.children[i].rotation.z+=0.0015;
					if( container.children[i].position.z > 100 ) {
						container.remove(container.children[i]);
						i++;
					}
				}
				container.rotation.z += 0.001;
				renderer.render( scene, camera );
			}
			requestAnimationFrame( animate );

		}

		if (window.DeviceOrientationEvent && ww <= 1024) {
		    window.addEventListener("deviceorientation", function (event) {
				mouse.x = ((event.gamma / 10)-0.5)/2;
				mouse.y = ((event.beta / 10)-0.5)/2;
		    }, true);

		} else {
			$(window).on('mousemove', function(event) {
				mouse.x = ((event.pageX / window.innerWidth)-0.5)*2;
				mouse.y = ((event.pageY / window.innerHeight)-0.5)*2 ;
			});
		}

		// console.log( window.DeviceOrientationEvent );
		// if (window.DeviceOrientationEvent) {
		//     window.addEventListener("deviceorientation", function (event) {
		// 		j = ((event.gamma / 10)-0.5)*7;
		// 		TweenMax.to( $("#homepage .doll-05"), 0.5, {rotation:j});
		// 		TweenMax.to( $("#homepage .doll-04"), 0.5, {rotation:-20+j});
		// 		TweenMax.to( $("#homepage .doll-03"), 0.5, {rotation:20+j});
		// 		TweenMax.to( $("#homepage .doll-02"), 0.5, {rotation:-35+j});
		// 		TweenMax.to( $("#homepage .doll-01"), 0.5, {rotation:35+j});

		// 		for( i=0; i<p_arr.length; i++ ) {
		// 			TweenMax.to(p_arr[i], 0.5, {x:j*2, rotation:j/3} );
		// 		}

		//     }, true);
		// }

		// $(window).on('mousemove', function(event) {
		// 	mouse.x = ((event.pageX / window.innerWidth)-0.5)*2;
		// 	mouse.y = ((event.pageY / window.innerHeight)-0.5)*2 ;
		// });

		this.stop = function() {
			isPlay = false;
		}
		this.play = function() {
			isPlay = true;
		}
		$(window).resize(resizeHandler);

		function resizeHandler() {
			ww = window.innerWidth;
			wh = window.innerHeight;
			camera.aspect = ww / wh;
			camera.updateProjectionMatrix();
			renderer.setSize( ww , wh );
		}


	}

	flowerFrame();
	function flowerFrame() {
		var ww = document.body.clientWidth;
		var wh = 120;
		var flowerTopApp = new PIXI.Application(ww, wh, {view:$(".flower-top")[0], transparent:true});
		var flowerBottomApp = new PIXI.Application(ww, wh, {view:$(".flower-bottom")[0], transparent:true});
		// console.log( flowerTopApp.renderer.plugins.interaction.autoPreventDefault );
		flowerTopApp.renderer.plugins.interaction.autoPreventDefault = false;
		flowerBottomApp.renderer.plugins.interaction.autoPreventDefault = false;
		$(".flower-top, .flower-bottom").css("touch-action", "");

		var flowers = [];
		var inset = 0;
		var saveRange = 50;

		if( ww > 450 ) { 
			saveRange = 50;
		} else {
			saveRange = 20;
		}


		var scene = new ScrollMagic.Scene({
			triggerElement: "#infomation",
			duration: 0,
			triggerHook: 0.3,
			reverse: false
		});
		scene.on("enter", openFlower);
		scene.addTo(controller);
		scene.isPlayed = false;

		init();
		function init() {
			flowers = [];
			for( var i=flowerTopApp.stage.children.length-1; i>=0; i-- ) {
				TweenMax.killTweensOf(flowerTopApp.stage.children[i]);
				TweenMax.killTweensOf(flowerBottomApp.stage.children[i]);
				flowerTopApp.stage.removeChild(flowerTopApp.stage.children[i]);
				flowerBottomApp.stage.removeChild(flowerBottomApp.stage.children[i]);
			}

			var distance = 60;
			if( ww > 450 ) { 
				distance = 60;
			} else {
				distance = 35;
			}
			for( var i=0; i<ww; i+=distance ) {
				var y = Math.random()*-inset-saveRange;
				var flower = createFlower(i, y, Math.PI+(Math.random()*(Math.PI/3)-Math.PI/6));			
				flowerBottomApp.stage.addChild(flower);

				var rotateValue = Math.random()*0.25+0.15;			
				flowers.push({sprite:flower, rotation:flower.rotation, scale:flower.scale, rotationValue: rotateValue});
				flower.rotation += rotateValue;
				flower.originalScale = flower.scale.x;
				if( !scene.isPlayed ) {
					flower.scale.x = flower.scale.y = 0;
				}				

				var y = wh + Math.random()*inset+saveRange;
				var flower = createFlower(i, y, (Math.random()*(Math.PI/3)-Math.PI/6));
				flowerTopApp.stage.addChild(flower);
				var rotateValue = Math.random()*0.25+0.15;
				flowers.push({sprite:flower, rotation:flower.rotation, scale:flower.scale, rotationValue: rotateValue});
				flower.rotation += rotateValue;
				flower.originalScale = flower.scale.x;
				if( !scene.isPlayed ) {
					flower.scale.x = flower.scale.y = 0;
				}
				// flower.scale.x = flower.scale.y = 0;
			}
			animate();
		}




		function distanceBetween(point1, point2) {
			return Math.sqrt(Math.pow(point2.x - point1.x, 2) + Math.pow(point2.y - point1.y, 2));
		}

		function angleBetween(point1, point2) {
  			return Math.atan2( point2.x - point1.x, point2.y - point1.y );
  		}


		function getPoint(theta, r) {
			var x = r *Math.sin(theta);
			var y = r *Math.cos(theta);
			return {x:x, y:y};
		}


		
		function animate() {
			for( var i=0; i<flowers.length; i++ ) {
				leftRotate(flowers[i]);
			}
			function leftRotate(obj) {
				TweenMax.to(obj.sprite, 10, {rotation: obj.rotation - obj.rotationValue,ease:Sine.easeInOut, onComplete:rightRotate, onCompleteParams:[obj]});
			}
			function rightRotate(obj) {
				TweenMax.to(obj.sprite, 10, {rotation: obj.rotation + obj.rotationValue,ease:Sine.easeInOut, onComplete:leftRotate, onCompleteParams:[obj]});
			}
		}


		function openFlower() {
			console.log(flowerTopApp.stage.children.length);
			for( var i=0; i<flowerTopApp.stage.children.length; i++ ) {
				TweenMax.to( flowerTopApp.stage.children[i].scale, 0.5, {x:flowerTopApp.stage.children[i].originalScale, y:flowerTopApp.stage.children[i].originalScale, ease:Back.easeOut.config(2.5), delay:i*0.05});
				TweenMax.to( flowerBottomApp.stage.children[i].scale, 0.5, {x:flowerBottomApp.stage.children[i].originalScale, y:flowerBottomApp.stage.children[i].originalScale, ease:Back.easeOut.config(2.5), delay:(flowerTopApp.stage.children.length-i)*0.05});
			}
			scene.isPlayed = true;
		}


		function createFlower(x, y, rotation) {
			var a = (Math.floor(Math.random()*9)+1);

			var sprite = PIXI.Sprite.fromImage('assets/images/flower'+ a +'.png');
			// console.log( a );
			sprite.anchor.set(0.5, 1);
			sprite.x = x;
			sprite.y = y;
			if( ww > 450 ) {
				sprite.scale.x = sprite.scale.y = Math.random()*0.15 + 0.15;
			} else {
				sprite.scale.x = sprite.scale.y = Math.random()*0.09 + 0.09;
			}
			
			sprite.rotation = rotation;
			// app.stage.addChild(sprite);

			return sprite;
		}

		var lastWW = ww;
		$(window).on('resize', function(event) {
			ww = document.body.clientWidth;
			wh = 120;
			flowerTopApp.renderer.resize(ww, wh);
			flowerBottomApp.renderer.resize(ww, wh);

			if( ww !== lastWW ) {
				if( ww > 450 ) { 
					saveRange = 40;
				} else {
					saveRange = 20;
				}
				init();
			}
			lastWW = ww;

			// if( scene.isPlayed ) {
			
			// }
		});

	}


	petalBackground();
	function petalBackground() {
		var mouse = {x:0, y:0};
		var layer = {x1: 0, x2:0, x3:0, x4:0, x5:0, y1:-160, y2:-160, y3:-160, y4:-160, y5:-160};


		if (window.DeviceOrientationEvent && ww <= 1024) {
		    window.addEventListener("deviceorientation", function (event) {
				mouse.x = ((event.gamma / 10)-0.5)/2;
				mouse.y = ((event.beta / 10)-0.5)/2;
				TweenMax.to($(".bgLayer-1"), 4, {x:Math.floor(mouse.x*45), y:Math.floor(mouse.y*45)});
				TweenMax.to($(".bgLayer-2"), 4, {x:Math.floor(mouse.x*36), y:Math.floor(mouse.y*36)});
				TweenMax.to($(".bgLayer-3"), 4, {x:Math.floor(mouse.x*27), y:Math.floor(mouse.y*27)});
				TweenMax.to($(".bgLayer-4"), 4, {x:Math.floor(mouse.x*18), y:Math.floor(mouse.y*18)});
				TweenMax.to($(".bgLayer-5"), 4, {x:Math.floor(mouse.x*9), y:Math.floor(mouse.y*9)});
		    }, true);

		} else {
			$(window).on('mousemove', function(event) {
				mouse.x = ((event.screenX / window.innerWidth)-0.5)*2;
				mouse.y = ((event.screenY / window.innerHeight)-0.5)*2 ;
				TweenMax.to($(".bgLayer-1"), 4, {x:Math.floor(mouse.x*45), y:Math.floor(mouse.y*45)});
				TweenMax.to($(".bgLayer-2"), 4, {x:Math.floor(mouse.x*36), y:Math.floor(mouse.y*36)});
				TweenMax.to($(".bgLayer-3"), 4, {x:Math.floor(mouse.x*27), y:Math.floor(mouse.y*27)});
				TweenMax.to($(".bgLayer-4"), 4, {x:Math.floor(mouse.x*18), y:Math.floor(mouse.y*18)});
				TweenMax.to($(".bgLayer-5"), 4, {x:Math.floor(mouse.x*9), y:Math.floor(mouse.y*9)});
			});
		}



		function updateBackgroundPosition() {
			$("#comment").css("background-position", layer.x1 + "px " + layer.y1 + "px, " + layer.x2 + "px " + layer.y2 + "px, " + layer.x3 + "px " + layer.y3 + "px, " + layer.x4 + "px " + layer.y4 + "px, " + layer.x5 + "px " + layer.y5 + "px");
		}

		var scene = new ScrollMagic.Scene({
			triggerElement: "#comment",
			duration: 0,
			triggerHook: 0.3,
			reverse: false
		});
		scene.setClassToggle("#comment .bg", "active");
		scene.addTo(controller);

	}


	var sectionList = [$("#masthead"), $("#infomation"), $("#comment")];
	var focusSection = 999;

	scrollHandler();
	$(window).on('scroll', scrollHandler);


	function scrollHandler() {
        var scrollTop = $(window).scrollTop();
        var scrollPercent = $(window).scrollTop() / ($(document).height() - $(window).height());

        for (var i = 0, length = sectionList.length; i < length; i++) {
            if (sectionList[i + 1] !== undefined) {
                if (scrollTop >= sectionList[i].offset().top && scrollTop < sectionList[i + 1].offset().top && scrollPercent !== 1 && focusSection !== i) {
                    ga('send', 'pageview', sectionList[i].attr("id"));
                    focusSection = i;
                    break;
                }
            } else {
                if ((scrollTop >= sectionList[i].offset().top || scrollPercent == 1) && focusSection !== i) {
                    ga('send', 'pageview', sectionList[i].attr("id"));
                    focusSection = i;
                    break;
                }
            }
        }
    
	}



});

var map;
var styleArray = [{"featureType":"administrative","elementType":"all","stylers":[{"saturation":"-100"}]},{"featureType":"administrative.province","elementType":"all","stylers":[{"visibility":"off"}]},{"featureType":"landscape","elementType":"all","stylers":[{"saturation":-100},{"lightness":65},{"visibility":"on"}]},{"featureType":"poi","elementType":"all","stylers":[{"saturation":-100},{"lightness":"50"},{"visibility":"simplified"}]},{"featureType":"road","elementType":"all","stylers":[{"saturation":"-100"}]},{"featureType":"road.highway","elementType":"all","stylers":[{"visibility":"simplified"}]},{"featureType":"road.arterial","elementType":"all","stylers":[{"lightness":"30"}]},{"featureType":"road.local","elementType":"all","stylers":[{"lightness":"40"}]},{"featureType":"transit","elementType":"all","stylers":[{"saturation":-100},{"visibility":"simplified"}]},{"featureType":"water","elementType":"geometry","stylers":[{"hue":"#ffff00"},{"lightness":-25},{"saturation":-97}]},{"featureType":"water","elementType":"labels","stylers":[{"lightness":-25},{"saturation":-100}]}];
function initMap() {
	// var offset = (window.innerWidth / 1920) * 0.01;

	map = new google.maps.Map(document.getElementById('map'), {
		center: {lat: 25.057105, lng: 121.446837},
		zoom: 16,
		scrollwheel: false,
		disableDefaultUI: true,
		styles: styleArray
	});

	var marker = new google.maps.Marker({
		position: {lat: 25.0570, lng: 121.4465},
		map: map,
		title: 'Hello World!'
	});
}

