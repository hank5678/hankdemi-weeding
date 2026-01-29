<?php
class ApiResponseEnvelope {
	public $Code;
	public $Message;
	public $Data;

	function __construct($Code = 0, $Message = '', $Data = null) {
		$this->Code = $Code;
		$this->Message = $Message;
		$this->Data = $Data;
	}

	public static function toJson($Code = 0, $Message = '', $Data = null) {
		header('Content-Type: application/json; charset=utf-8');
		// if( floor($Code) == 400 ) {
		// 	header("HTTP/1.1 400 Bad Request");
		// }
		// if( floor($Code) == 404 ) {
		// 	header("HTTP/1.1 404 Not Found");
		// }
		// if( floor($Code) == 500 ) {
		// 	header("HTTP/1.1 500 Internal Server Error");
		// }
		echo json_enCode(new ApiResponseEnvelope($Code, $Message, $Data));
		exit;
	}
}
?>