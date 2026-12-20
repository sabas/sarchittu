/*crea la mappa e passa l'oggetto)*/
function initmap(div, lat, lon, zoom)
{
var layerurl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
var	attr = 'Dati &copy; <a href="http://openstreetmap.org">OpenStreetMap</a> sotto licenza ODBL';

var tile = new L.TileLayer(layerurl, {maxZoom: 18, attribution: attr});

var map = new L.Map(div);
map.setView(new L.LatLng(lat, lon), zoom);
map.addLayer(tile);
return map;
}


/* funzione per creare un marker facilmente, oggetto mappa, tipo, coordinate e testo*/
function putMarker(map, type, lat, lon, text)
{//nego,ricettive,locali

	var negozi = L.icon({iconUrl:'../dist/n.png', iconSize:[25,41],iconAnchor:[12,0]});

	var hotel = L.icon({iconUrl: '../dist/h.png', iconSize:[25,41],iconAnchor:[12,0]});

	var locali = L.icon({iconUrl: '../dist/l.png', iconSize:[25,41],iconAnchor:[12,0]});


	var marker;
	var thisIcon;
	if (type=='negozi') thisIcon = negozi;
	else if (type=='hotel') thisIcon = hotel;
	else if (type=='locali') thisIcon = locali;

	if(type==='')
	marker = L.marker([lat, lon]).bindPopup(text).addTo(map);
	else
	marker = L.marker([lat, lon],{icon:thisIcon}).bindPopup(text).addTo(map);
	return marker;
}

/*un semplice wrapper*/
function removeMarker(map, marker)
{
map.removeLayer(marker);
}
