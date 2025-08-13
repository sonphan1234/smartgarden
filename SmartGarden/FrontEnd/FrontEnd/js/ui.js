/* 
 * Web-IO 4.0: MQTT WebSocket example
 */
const tempValue = document.querySelector('#temp_value')
const LedValue = document.querySelector('#Led_value')

const humidyValue = document.querySelector('#humidy_value')
const lightValue = document.querySelector('#light_value')
const solValue = document.querySelector('#soil_value')

const ledIndex = 0
const emtyIndex = 1
const pumpIndex = 2
var arrState = [1,1,1]
/* Updates the CSS class of an DOM element */
function UpdateElement(ioname, displayClass){
	var cell = document.getElementById(ioname);
	if (cell){
		cell.className = displayClass;
	}
 } 
function sendStateDevices(message) {
	var message1 = new Paho.Message(message);
	message1.destinationName = "esp8266/control";
	mqttClient.send(message1);
}

 /* Toggles an input in the web interfaces and 
 * initiates an MQTT publish */
function ToggleOutput(ioname){
	var cell = document.getElementById(ioname);
	switch (cell.className){
	case "on":
		var message = new Paho.Message("OFF");
		message.destinationName = "mywebio/" + ioname + "/set";
		mqttClient.send(message);
		cell.className = "set_off";
		break;
	case "off":
		var message = new Paho.Message(JSON.stringify({"temp":39,"humidy":70,"gas":0.8}));
		message.destinationName = "testtopic/3";
		mqttClient.send(message);
		cell.className = "set_on";
		break;
	default:
		cell.className = "unknown";
		break;
	}
	
};

function changeStatus1(){
	btnLed = document.getElementById('icon_sw1');

	led = document.getElementById('icon_led1')
	 if(btnLed.getAttribute('src') == './icon_control/icon_sw_off.png'){
		arrState[ledIndex] = 0
		var message = arrState.join('')
		sendStateDevices(message)
		btnLed.setAttribute('src','./icon_control/icon_sw_on.png') 
		led.setAttribute('src','./icon_control/icon_ledon.png') 
	 }
	 
	 else if(btnLed.getAttribute('src') == './icon_control/icon_sw_on.png'){
		arrState[ledIndex] = 1
		var message = arrState.join('')
		sendStateDevices(message)
		btnLed.setAttribute('src','./icon_control/icon_sw_off.png');
		led.setAttribute('src','./icon_control/icon_ledoff.png') 
	 }
 }

 function changeStatus2(){
	btnLed = document.getElementById('icon_sw2');

	led = document.getElementById('icon_led2')
	 if(btnLed.getAttribute('src') == './icon_control/icon_sw_off.png'){
		arrState[pumpIndex] = 0
		var message = arrState.join('')
		sendStateDevices(message)
		btnLed.setAttribute('src','./icon_control/icon_sw_on.png') 
	 }
	 
	 else if(btnLed.getAttribute('src') == './icon_control/icon_sw_on.png'){
		arrState[pumpIndex] = 1
		var message = arrState.join('')
		sendStateDevices(message)
		btnLed.setAttribute('src','./icon_control/icon_sw_off.png');
	 }
 }

    mqttClient.onMessageArrived = function (message) {
    console.log("Received message:", message.payloadString);
    obj = JSON.parse(message.payloadString)
	console.log(obj.Led)
	
	if ( tempValue && humidyValue && lightValue && solValue) {
		tempValue.textContent = `${obj.Temp}°C`
		humidyValue.textContent = `${obj.Humi}`
		lightValue.textContent = `${obj.Soil}`
		solValue.textContent = `${obj.Light}`
	}
    
	if((document.getElementById('icon_sw2').getAttribute('src') == './icon_control/icon_sw_off.png') && obj.Light <= 10){
		console.log(obj.Light)
			arrState[pumpIndex] = 0
			var message = arrState.join('')
			sendStateDevices(message)
			document.getElementById('icon_sw2').setAttribute('src','./icon_control/icon_sw_on.png') 
	}else if((document.getElementById('icon_sw2').getAttribute('src') == './icon_control/icon_sw_on.png') && obj.Light >= 50){
		console.log(obj.Light)
			arrState[pumpIndex] = 1
			var message = arrState.join('')
			sendStateDevices(message)
			document.getElementById('icon_sw2').setAttribute('src','./icon_control/icon_sw_off.png');
	}

	if(obj.Led === '0') {
		document.getElementById('icon_sw1').setAttribute('src','./icon_control/icon_sw_on.png') 
		document.getElementById('icon_led1').setAttribute('src','./icon_control/icon_ledon.png') 
	}else {
		document.getElementById('icon_sw1').setAttribute('src','./icon_control/icon_sw_off.png');
		document.getElementById('icon_led1')('src','./icon_control/icon_ledoff.png') 
	}

	if(obj.Relay === '0') {
		document.getElementById('icon_sw2').setAttribute('src','./icon_control/icon_sw_on.png') 

	}else {
		document.getElementById('icon_sw2').setAttribute('src','./icon_control/icon_sw_off.png') 
	}
   
}
	

