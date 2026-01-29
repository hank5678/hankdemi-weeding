<?php
class Validate {
	public $str;
	public $type;

	function __construct($str) {

	}

	public static function isName($str) {
	    if ( mb_strlen($str) > 0 && mb_strlen($str) < 30 ) {
	        return true;
	    } else {
	        return false;
	    }
	}
	public static function isAddress($str) {
	    if ( mb_strlen($str) > 0 && mb_strlen($str) < 150 ) {
	        return true;
	    } else {
	        return false;
	    }
	}
	
	public static function isEmail($str) {
	    if (filter_var($str, FILTER_VALIDATE_EMAIL)) {
	        return true;
	    } else {
	        return false;
	    }
	}

	public static function isPhone($str) {
	    if(preg_match("/09[0-9]{8}/", $str) && strlen($str) == 10 ) {
	        return true;
	    } else {
	        return false;
	    }
	}

	public static function isFBUID($str) {
	    if ( mb_strlen($str) > 0 && mb_strlen($str) < 100 ) {
	        return true;
	    } else {
	        return false;
	    }
	}

}




?>

