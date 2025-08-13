/* 
 * MQTT-WebClient example for Web-IO 4.0
*/
var hostname = "mqtt-dashboard.com";
var port = 8884;
var clientId = "clientId-Scon5OKE0D";
clientId += new Date().getUTCMilliseconds();
var username = "";
var password = "";
var subscription = "mywebio/+/status";

mqttClient = new Paho.Client(hostname, port, clientId);
mqttClient.onMessageArrived =  MessageArrived;
mqttClient.onConnectionLost = ConnectionLost;
Connect();

/*Initiates a connection to the MQTT broker*/
function Connect(){
	mqttClient.connect({
		onSuccess: Connected,
		onFailure: ConnectionFailed,
		keepAliveInterval: 10,
		userName: username,
		useSSL: true,
		password: password	
	});
}

/*Callback for successful MQTT connection */
function Connected() {
  console.log("Connected to MQTT");
  mqttClient.subscribe("esp8266/sensor");
 
}

/*Callback for failed connection*/
function ConnectionFailed(res) {
	console.log("Connect failed:" + res.errorMessage);
}

/*Callback for lost connection*/
function ConnectionLost(res) {
  if (res.errorCode != 0) {
	console.log("Connection lost:" + res.errorMessage);
	Connect();
  }
}

/*Callback for incoming message processing */
function MessageArrived(message) {
	console.log(message.destinationName +" : " + message.payloadString);
	switch(message.payloadString){
		case "ON":
			displayClass = "on";
			break;
		case "OFF":
			displayClass = "off";
			break;
		default:
			displayClass = "unknown";
	}
	var topic = message.destinationName.split("/");
	if (topic.length == 3){
		var ioname = topic[1];
		UpdateElement(ioname, displayClass);
	}
}



