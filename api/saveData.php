<?php

	// require_once "lib/firebaseInterface.php";
	// require_once "lib/firebaseStub.php";
	require_once "lib/firebaseLib.php";
	require_once "Validate.php";
	require_once "ApiResponseEnvelope.php";

	const DEFAULT_URL = 'https://hanktest-d059a.firebaseio.com/';
	const DEFAULT_TOKEN = 'fKlwjv0df22I1YXy72mo67cp9nbx17P7a1EEmcp4';
	// const DEFAULT_PATH = '/firebase/example';




	$ip = "";
	if (!empty($_SERVER['HTTP_CLIENT_IP'])) {
	    $ip = $_SERVER['HTTP_CLIENT_IP'];
	} elseif (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
	    $ip = $_SERVER['HTTP_X_FORWARDED_FOR'];
	} else {
	    $ip = $_SERVER['REMOTE_ADDR'];
	}

	$ipChecker = 0;
	$firebase = new \Firebase\FirebaseLib(DEFAULT_URL, DEFAULT_TOKEN);

	$inviteData = json_decode( $firebase->get('/invite/') );
	$nowip = explode(':', $ip);
	foreach($inviteData as $value ) {
		$myip = explode(':', $value->ip);

		if( $myip[0] == $nowip[0] ) {
			$ipChecker+=1;
		}
	}

	// echo $ipChecker;
	if( $ipChecker > 5 ) {
		ApiResponseEnvelope::toJson(400.9, 'Bad request');
	}



	$name = $_POST['name'];
	$tel = $_POST['tel'];
	$friend = $_POST['friend'];
	$kidSeat = $_POST['kidSeat'];
	$foodType = $_POST['foodType'];
	$inviteType = $_POST['inviteType'];
	$email = $_POST['email'];
	$address = $_POST['address'];


	if( !Validate::isName($name) ) {
		// NAME 不正確
		ApiResponseEnvelope::toJson(400.1, 'Bad request');
	}

	if( !Validate::isPhone($tel) ) {
		// PHONE 不正確
		ApiResponseEnvelope::toJson(400.2, 'Bad request');
	}


	if( $friend !== "1" && $friend !== "2" ) {
		ApiResponseEnvelope::toJson(400.3, 'Bad request');
	}

	if( $kidSeat !== "1" && $kidSeat !== "2" ) {
		ApiResponseEnvelope::toJson(400.4, 'Bad request');
	}


	if( $foodType !== "1" && $foodType !== "2" ) {
		ApiResponseEnvelope::toJson(400.5, 'Bad request');
	}


	if( $inviteType !== "1" && $inviteType !== "2" && $inviteType !== "3" ) {
		ApiResponseEnvelope::toJson(400.6, 'Bad request');
	}


	if( $inviteType == "1" ) {
		if( !Validate::isEmail($email) ) {
			// EMAIL 不正確
			ApiResponseEnvelope::toJson(400.7, 'Bad request');
		}
	}
	if( $inviteType == "2" ) {
		if( !Validate::isAddress($address) ) {
			// EMAIL 不正確
			ApiResponseEnvelope::toJson(400.8, 'Bad request');
		}
	}





	
	// --- storing an array ---
	// $data = array(
	//     "address" => "taipei",
	//     "email" => "hank5678tw@gmai.com",
	//     "id" => 42
	// );

	if( $inviteType == "1" ) {
		$data = array(
		    "name" => $name,
		    "tel" => $tel,
		    "friend" => $friend,
		    "kidSeat" => $kidSeat,
		    "foodType" => $foodType,
		    "inviteType" => $inviteType,
		    "email" => $email,
		    "ip" => $ip
		);

	}

	if( $inviteType == "2" ) {
		$data = array(
		    "name" => $name,
		    "tel" => $tel,
		    "friend" => $friend,
		    "kidSeat" => $kidSeat,
		    "foodType" => $foodType,
		    "inviteType" => $inviteType,
		    "address" => $address,
		    "ip" => $ip
		);

	}

	if( $inviteType == "3" ) {
		$data = array(
		    "name" => $name,
		    "tel" => $tel,
		    "friend" => $friend,
		    "kidSeat" => $kidSeat,
		    "foodType" => $foodType,
		    "inviteType" => $inviteType,
		    "ip" => $ip
		);
	}



	$firebase->push('invite/', $data);

	// --- storing a string ---
	// $firebase->set(DEFAULT_PATH . '/name/contact001', "John Doe");

	// --- reading the stored string ---
	// $name = $firebase->get(DEFAULT_PATH . '/name/contact001');
	// echo "ok";

	ApiResponseEnvelope::toJson(200, 'OK');


?>