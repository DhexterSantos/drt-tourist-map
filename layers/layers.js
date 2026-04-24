var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_MUNICIPALBOUNDARY_2 = new ol.format.GeoJSON();
var features_MUNICIPALBOUNDARY_2 = format_MUNICIPALBOUNDARY_2.readFeatures(json_MUNICIPALBOUNDARY_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MUNICIPALBOUNDARY_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MUNICIPALBOUNDARY_2.addFeatures(features_MUNICIPALBOUNDARY_2);
var lyr_MUNICIPALBOUNDARY_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MUNICIPALBOUNDARY_2, 
                style: style_MUNICIPALBOUNDARY_2,
                popuplayertitle: 'MUNICIPAL  BOUNDARY',
                interactive: true,
                title: '<img src="styles/legend/MUNICIPALBOUNDARY_2.png" /> MUNICIPAL  BOUNDARY'
            });
var format_BARANGAYBOUNDARY_3 = new ol.format.GeoJSON();
var features_BARANGAYBOUNDARY_3 = format_BARANGAYBOUNDARY_3.readFeatures(json_BARANGAYBOUNDARY_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BARANGAYBOUNDARY_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BARANGAYBOUNDARY_3.addFeatures(features_BARANGAYBOUNDARY_3);
var lyr_BARANGAYBOUNDARY_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BARANGAYBOUNDARY_3, 
                style: style_BARANGAYBOUNDARY_3,
                popuplayertitle: 'BARANGAY BOUNDARY',
                interactive: true,
                title: '<img src="styles/legend/BARANGAYBOUNDARY_3.png" /> BARANGAY BOUNDARY'
            });
var format_FIRESTATION_4 = new ol.format.GeoJSON();
var features_FIRESTATION_4 = format_FIRESTATION_4.readFeatures(json_FIRESTATION_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FIRESTATION_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FIRESTATION_4.addFeatures(features_FIRESTATION_4);
var lyr_FIRESTATION_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FIRESTATION_4, 
                style: style_FIRESTATION_4,
                popuplayertitle: 'FIRE STATION',
                interactive: true,
                title: '<img src="styles/legend/FIRESTATION_4.png" /> FIRE STATION'
            });
var format_POLICESTATION_5 = new ol.format.GeoJSON();
var features_POLICESTATION_5 = format_POLICESTATION_5.readFeatures(json_POLICESTATION_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_POLICESTATION_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_POLICESTATION_5.addFeatures(features_POLICESTATION_5);
var lyr_POLICESTATION_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_POLICESTATION_5, 
                style: style_POLICESTATION_5,
                popuplayertitle: 'POLICE STATION',
                interactive: true,
                title: '<img src="styles/legend/POLICESTATION_5.png" /> POLICE STATION'
            });
var format_EvacuationCenter_6 = new ol.format.GeoJSON();
var features_EvacuationCenter_6 = format_EvacuationCenter_6.readFeatures(json_EvacuationCenter_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EvacuationCenter_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EvacuationCenter_6.addFeatures(features_EvacuationCenter_6);
var lyr_EvacuationCenter_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EvacuationCenter_6, 
                style: style_EvacuationCenter_6,
                popuplayertitle: ' Evacuation Center',
                interactive: true,
                title: '<img src="styles/legend/EvacuationCenter_6.png" />  Evacuation Center'
            });
var format_RURALHEALTHUNIT_7 = new ol.format.GeoJSON();
var features_RURALHEALTHUNIT_7 = format_RURALHEALTHUNIT_7.readFeatures(json_RURALHEALTHUNIT_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RURALHEALTHUNIT_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RURALHEALTHUNIT_7.addFeatures(features_RURALHEALTHUNIT_7);
var lyr_RURALHEALTHUNIT_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RURALHEALTHUNIT_7, 
                style: style_RURALHEALTHUNIT_7,
                popuplayertitle: 'RURAL HEALTH UNIT ',
                interactive: true,
                title: '<img src="styles/legend/RURALHEALTHUNIT_7.png" /> RURAL HEALTH UNIT '
            });
var format_MUNICIPALHALL_8 = new ol.format.GeoJSON();
var features_MUNICIPALHALL_8 = format_MUNICIPALHALL_8.readFeatures(json_MUNICIPALHALL_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MUNICIPALHALL_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MUNICIPALHALL_8.addFeatures(features_MUNICIPALHALL_8);
var lyr_MUNICIPALHALL_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MUNICIPALHALL_8, 
                style: style_MUNICIPALHALL_8,
                popuplayertitle: 'MUNICIPAL  HALL',
                interactive: true,
                title: '<img src="styles/legend/MUNICIPALHALL_8.png" /> MUNICIPAL  HALL'
            });
var format_CHURCH_9 = new ol.format.GeoJSON();
var features_CHURCH_9 = format_CHURCH_9.readFeatures(json_CHURCH_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CHURCH_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CHURCH_9.addFeatures(features_CHURCH_9);
var lyr_CHURCH_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CHURCH_9, 
                style: style_CHURCH_9,
                popuplayertitle: 'CHURCH',
                interactive: true,
                title: '<img src="styles/legend/CHURCH_9.png" /> CHURCH'
            });
var format_CAFE_10 = new ol.format.GeoJSON();
var features_CAFE_10 = format_CAFE_10.readFeatures(json_CAFE_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CAFE_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CAFE_10.addFeatures(features_CAFE_10);
var lyr_CAFE_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CAFE_10, 
                style: style_CAFE_10,
                popuplayertitle: 'CAFE',
                interactive: true,
                title: '<img src="styles/legend/CAFE_10.png" /> CAFE'
            });
var format_RESORT_11 = new ol.format.GeoJSON();
var features_RESORT_11 = format_RESORT_11.readFeatures(json_RESORT_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RESORT_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RESORT_11.addFeatures(features_RESORT_11);
var lyr_RESORT_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RESORT_11, 
                style: style_RESORT_11,
                popuplayertitle: 'RESORT',
                interactive: true,
                title: '<img src="styles/legend/RESORT_11.png" /> RESORT'
            });
var format_RECREATIONAL_12 = new ol.format.GeoJSON();
var features_RECREATIONAL_12 = format_RECREATIONAL_12.readFeatures(json_RECREATIONAL_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RECREATIONAL_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RECREATIONAL_12.addFeatures(features_RECREATIONAL_12);
var lyr_RECREATIONAL_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RECREATIONAL_12, 
                style: style_RECREATIONAL_12,
                popuplayertitle: 'RECREATIONAL',
                interactive: true,
                title: '<img src="styles/legend/RECREATIONAL_12.png" /> RECREATIONAL'
            });
var format_NATURALATTRACTION_13 = new ol.format.GeoJSON();
var features_NATURALATTRACTION_13 = format_NATURALATTRACTION_13.readFeatures(json_NATURALATTRACTION_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NATURALATTRACTION_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NATURALATTRACTION_13.addFeatures(features_NATURALATTRACTION_13);
var lyr_NATURALATTRACTION_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NATURALATTRACTION_13, 
                style: style_NATURALATTRACTION_13,
                popuplayertitle: 'NATURAL ATTRACTION',
                interactive: true,
                title: '<img src="styles/legend/NATURALATTRACTION_13.png" /> NATURAL ATTRACTION'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_MUNICIPALBOUNDARY_2.setVisible(true);lyr_BARANGAYBOUNDARY_3.setVisible(true);lyr_FIRESTATION_4.setVisible(true);lyr_POLICESTATION_5.setVisible(true);lyr_EvacuationCenter_6.setVisible(true);lyr_RURALHEALTHUNIT_7.setVisible(true);lyr_MUNICIPALHALL_8.setVisible(true);lyr_CHURCH_9.setVisible(true);lyr_CAFE_10.setVisible(true);lyr_RESORT_11.setVisible(true);lyr_RECREATIONAL_12.setVisible(true);lyr_NATURALATTRACTION_13.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_OSMStandard_1,lyr_MUNICIPALBOUNDARY_2,lyr_BARANGAYBOUNDARY_3,lyr_FIRESTATION_4,lyr_POLICESTATION_5,lyr_EvacuationCenter_6,lyr_RURALHEALTHUNIT_7,lyr_MUNICIPALHALL_8,lyr_CHURCH_9,lyr_CAFE_10,lyr_RESORT_11,lyr_RECREATIONAL_12,lyr_NATURALATTRACTION_13];
lyr_MUNICIPALBOUNDARY_2.set('fieldAliases', {'id': 'id', });
lyr_BARANGAYBOUNDARY_3.set('fieldAliases', {'id': 'id', });
lyr_FIRESTATION_4.set('fieldAliases', {'PHOTO_PATH': 'PHOTO_PATH', 'FIRE STATI': 'FIRE STATI', 'LATITUDE': 'LATITUDE', 'LONGITUDE': 'LONGITUDE', 'CONTACTS': 'CONTACTS', });
lyr_POLICESTATION_5.set('fieldAliases', {'PHOTO_PATH': 'PHOTO_PATH', 'POLICE STA': 'POLICE STA', 'LATITUDE': 'LATITUDE', 'LONGITUDE': 'LONGITUDE', 'CONTACTS': 'CONTACTS', });
lyr_EvacuationCenter_6.set('fieldAliases', {'fid': 'fid', 'PHOTO_PATH': 'PHOTO_PATH', 'Location/Barangay': 'Location/Barangay', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Capacity': 'Capacity', 'Contact Person': 'Contact Person', 'Contact Number': 'Contact Number', });
lyr_RURALHEALTHUNIT_7.set('fieldAliases', {'PHOTO_PATH': 'PHOTO_PATH', 'field_2': 'field_2', 'LATITUDE': 'LATITUDE', 'LONGITUDE': 'LONGITUDE', 'CONTACT': 'CONTACT', });
lyr_MUNICIPALHALL_8.set('fieldAliases', {'PHOTO_PATH': 'PHOTO_PATH', 'field_2': 'field_2', 'LATITUDE': 'LATITUDE', 'LONGITUDE': 'LONGITUDE', 'CONTACT': 'CONTACT', });
lyr_CHURCH_9.set('fieldAliases', {'PHOTO_PATH': 'PHOTO_PATH', 'CHURCHES': 'CHURCHES', 'LATITUDE': 'LATITUDE', 'LONGITUDE': 'LONGITUDE', 'LOCATION': 'LOCATION', });
lyr_CAFE_10.set('fieldAliases', {'PHOTO_PATH': 'PHOTO_PATH', 'CAFE/RESTA': 'CAFE/RESTA', 'LATITUDE': 'LATITUDE', 'LONGITUDE': 'LONGITUDE', 'TYPE': 'TYPE', 'LOCATION': 'LOCATION', 'ROAD ACCES': 'ROAD ACCES', 'AMENITIES': 'AMENITIES', 'CAPACITY': 'CAPACITY', 'CONTACTS_': 'CONTACTS_', 'field_11': 'field_11', 'field_12': 'field_12', 'field_13': 'field_13', });
lyr_RESORT_11.set('fieldAliases', {'PHOTO_PATH': 'PHOTO_PATH', 'RESORTS': 'RESORTS', 'LATITUDE': 'LATITUDE', 'LONGITUDE': 'LONGITUDE', 'TYPE': 'TYPE', 'LOCATION': 'LOCATION', 'ROAD ACCES': 'ROAD ACCES', 'AMENITIES': 'AMENITIES', 'CAPACITY': 'CAPACITY', 'CONTACTS_': 'CONTACTS_', 'field_11': 'field_11', 'field_12': 'field_12', 'field_13': 'field_13', 'field_14': 'field_14', 'field_15': 'field_15', 'field_16': 'field_16', 'field_17': 'field_17', 'field_18': 'field_18', 'field_19': 'field_19', 'field_20': 'field_20', 'field_21': 'field_21', 'field_22': 'field_22', 'field_23': 'field_23', 'field_24': 'field_24', 'field_25': 'field_25', });
lyr_RECREATIONAL_12.set('fieldAliases', {'PHOTO_PATH': 'PHOTO_PATH', 'RECREATION': 'RECREATION', 'LATITUDE': 'LATITUDE', 'LONGITUDE': 'LONGITUDE', 'TYPE': 'TYPE', 'LOCATION': 'LOCATION', 'ROAD ACCES': 'ROAD ACCES', 'AMENITIES': 'AMENITIES', 'CAPACITY': 'CAPACITY', 'CONTACTS_': 'CONTACTS_', 'field_11': 'field_11', 'field_12': 'field_12', 'field_13': 'field_13', 'field_14': 'field_14', });
lyr_NATURALATTRACTION_13.set('fieldAliases', {'PHOTO_PATH': 'PHOTO_PATH', 'NATURAL AT': 'NATURAL AT', 'LATITUDE': 'LATITUDE', 'LONGITUDE': 'LONGITUDE', 'TYPE': 'TYPE', 'LOCATION': 'LOCATION', 'ROAD ACCES': 'ROAD ACCES', 'AMENITIES': 'AMENITIES', 'CAPACITY': 'CAPACITY', 'CONTACTS_': 'CONTACTS_', 'field_11': 'field_11', 'field_12': 'field_12', 'field_13': 'field_13', 'field_14': 'field_14', 'field_15': 'field_15', 'field_16': 'field_16', 'field_17': 'field_17', 'field_18': 'field_18', 'field_19': 'field_19', 'field_20': 'field_20', 'field_21': 'field_21', 'field_22': 'field_22', 'field_23': 'field_23', });
lyr_MUNICIPALBOUNDARY_2.set('fieldImages', {'id': 'TextEdit', });
lyr_BARANGAYBOUNDARY_3.set('fieldImages', {'id': 'TextEdit', });
lyr_FIRESTATION_4.set('fieldImages', {'PHOTO_PATH': 'ExternalResource', 'FIRE STATI': 'TextEdit', 'LATITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'CONTACTS': 'TextEdit', });
lyr_POLICESTATION_5.set('fieldImages', {'PHOTO_PATH': 'ExternalResource', 'POLICE STA': 'TextEdit', 'LATITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'CONTACTS': 'TextEdit', });
lyr_EvacuationCenter_6.set('fieldImages', {'fid': 'TextEdit', 'PHOTO_PATH': 'ExternalResource', 'Location/Barangay': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Capacity': 'Range', 'Contact Person': 'TextEdit', 'Contact Number': 'TextEdit', });
lyr_RURALHEALTHUNIT_7.set('fieldImages', {'PHOTO_PATH': 'ExternalResource', 'field_2': 'TextEdit', 'LATITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'CONTACT': 'TextEdit', });
lyr_MUNICIPALHALL_8.set('fieldImages', {'PHOTO_PATH': 'ExternalResource', 'field_2': 'TextEdit', 'LATITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'CONTACT': 'TextEdit', });
lyr_CHURCH_9.set('fieldImages', {'PHOTO_PATH': 'ExternalResource', 'CHURCHES': 'TextEdit', 'LATITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'LOCATION': 'TextEdit', });
lyr_CAFE_10.set('fieldImages', {'PHOTO_PATH': 'ExternalResource', 'CAFE/RESTA': 'TextEdit', 'LATITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'TYPE': 'TextEdit', 'LOCATION': 'TextEdit', 'ROAD ACCES': 'TextEdit', 'AMENITIES': 'TextEdit', 'CAPACITY': 'TextEdit', 'CONTACTS_': 'TextEdit', 'field_11': 'TextEdit', 'field_12': 'TextEdit', 'field_13': 'TextEdit', });
lyr_RESORT_11.set('fieldImages', {'PHOTO_PATH': 'ExternalResource', 'RESORTS': 'TextEdit', 'LATITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'TYPE': 'TextEdit', 'LOCATION': 'TextEdit', 'ROAD ACCES': 'TextEdit', 'AMENITIES': 'TextEdit', 'CAPACITY': 'TextEdit', 'CONTACTS_': 'TextEdit', 'field_11': 'TextEdit', 'field_12': 'TextEdit', 'field_13': 'TextEdit', 'field_14': 'TextEdit', 'field_15': 'TextEdit', 'field_16': 'TextEdit', 'field_17': 'TextEdit', 'field_18': 'TextEdit', 'field_19': 'TextEdit', 'field_20': 'TextEdit', 'field_21': 'TextEdit', 'field_22': 'TextEdit', 'field_23': 'TextEdit', 'field_24': 'TextEdit', 'field_25': 'TextEdit', });
lyr_RECREATIONAL_12.set('fieldImages', {'PHOTO_PATH': 'ExternalResource', 'RECREATION': 'TextEdit', 'LATITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'TYPE': 'TextEdit', 'LOCATION': 'TextEdit', 'ROAD ACCES': 'TextEdit', 'AMENITIES': 'TextEdit', 'CAPACITY': 'TextEdit', 'CONTACTS_': 'TextEdit', 'field_11': 'TextEdit', 'field_12': 'TextEdit', 'field_13': 'TextEdit', 'field_14': 'TextEdit', });
lyr_NATURALATTRACTION_13.set('fieldImages', {'PHOTO_PATH': 'ExternalResource', 'NATURAL AT': 'TextEdit', 'LATITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'TYPE': 'TextEdit', 'LOCATION': 'TextEdit', 'ROAD ACCES': 'TextEdit', 'AMENITIES': 'TextEdit', 'CAPACITY': 'TextEdit', 'CONTACTS_': 'TextEdit', 'field_11': 'TextEdit', 'field_12': 'TextEdit', 'field_13': 'TextEdit', 'field_14': 'TextEdit', 'field_15': 'TextEdit', 'field_16': 'TextEdit', 'field_17': 'TextEdit', 'field_18': 'TextEdit', 'field_19': 'TextEdit', 'field_20': 'TextEdit', 'field_21': 'TextEdit', 'field_22': 'TextEdit', 'field_23': 'TextEdit', });
lyr_MUNICIPALBOUNDARY_2.set('fieldLabels', {'id': 'hidden field', });
lyr_BARANGAYBOUNDARY_3.set('fieldLabels', {'id': 'hidden field', });
lyr_FIRESTATION_4.set('fieldLabels', {'PHOTO_PATH': 'no label', 'FIRE STATI': 'inline label - visible with data', 'LATITUDE': 'hidden field', 'LONGITUDE': 'hidden field', 'CONTACTS': 'inline label - visible with data', });
lyr_POLICESTATION_5.set('fieldLabels', {'PHOTO_PATH': 'no label', 'POLICE STA': 'inline label - visible with data', 'LATITUDE': 'hidden field', 'LONGITUDE': 'hidden field', 'CONTACTS': 'inline label - visible with data', });
lyr_EvacuationCenter_6.set('fieldLabels', {'fid': 'hidden field', 'PHOTO_PATH': 'no label', 'Location/Barangay': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', 'Capacity': 'inline label - always visible', 'Contact Person': 'inline label - always visible', 'Contact Number': 'inline label - always visible', });
lyr_RURALHEALTHUNIT_7.set('fieldLabels', {'PHOTO_PATH': 'no label', 'field_2': 'no label', 'LATITUDE': 'hidden field', 'LONGITUDE': 'hidden field', 'CONTACT': 'inline label - visible with data', });
lyr_MUNICIPALHALL_8.set('fieldLabels', {'PHOTO_PATH': 'no label', 'field_2': 'no label', 'LATITUDE': 'hidden field', 'LONGITUDE': 'hidden field', 'CONTACT': 'inline label - visible with data', });
lyr_CHURCH_9.set('fieldLabels', {'PHOTO_PATH': 'no label', 'CHURCHES': 'inline label - visible with data', 'LATITUDE': 'hidden field', 'LONGITUDE': 'hidden field', 'LOCATION': 'inline label - visible with data', });
lyr_CAFE_10.set('fieldLabels', {'PHOTO_PATH': 'no label', 'CAFE/RESTA': 'no label', 'LATITUDE': 'hidden field', 'LONGITUDE': 'hidden field', 'TYPE': 'inline label - visible with data', 'LOCATION': 'inline label - visible with data', 'ROAD ACCES': 'inline label - visible with data', 'AMENITIES': 'inline label - visible with data', 'CAPACITY': 'inline label - visible with data', 'CONTACTS_': 'inline label - visible with data', 'field_11': 'hidden field', 'field_12': 'hidden field', 'field_13': 'hidden field', });
lyr_RESORT_11.set('fieldLabels', {'PHOTO_PATH': 'no label', 'RESORTS': 'no label', 'LATITUDE': 'hidden field', 'LONGITUDE': 'hidden field', 'TYPE': 'inline label - visible with data', 'LOCATION': 'inline label - always visible', 'ROAD ACCES': 'inline label - visible with data', 'AMENITIES': 'inline label - visible with data', 'CAPACITY': 'inline label - visible with data', 'CONTACTS_': 'inline label - visible with data', 'field_11': 'hidden field', 'field_12': 'hidden field', 'field_13': 'hidden field', 'field_14': 'hidden field', 'field_15': 'hidden field', 'field_16': 'hidden field', 'field_17': 'hidden field', 'field_18': 'hidden field', 'field_19': 'hidden field', 'field_20': 'hidden field', 'field_21': 'hidden field', 'field_22': 'hidden field', 'field_23': 'hidden field', 'field_24': 'hidden field', 'field_25': 'hidden field', });
lyr_RECREATIONAL_12.set('fieldLabels', {'PHOTO_PATH': 'no label', 'RECREATION': 'no label', 'LATITUDE': 'hidden field', 'LONGITUDE': 'hidden field', 'TYPE': 'inline label - visible with data', 'LOCATION': 'inline label - visible with data', 'ROAD ACCES': 'inline label - visible with data', 'AMENITIES': 'inline label - visible with data', 'CAPACITY': 'inline label - visible with data', 'CONTACTS_': 'inline label - visible with data', 'field_11': 'hidden field', 'field_12': 'hidden field', 'field_13': 'hidden field', 'field_14': 'hidden field', });
lyr_NATURALATTRACTION_13.set('fieldLabels', {'PHOTO_PATH': 'no label', 'NATURAL AT': 'no label', 'LATITUDE': 'hidden field', 'LONGITUDE': 'hidden field', 'TYPE': 'inline label - visible with data', 'LOCATION': 'inline label - visible with data', 'ROAD ACCES': 'inline label - visible with data', 'AMENITIES': 'inline label - visible with data', 'CAPACITY': 'inline label - visible with data', 'CONTACTS_': 'inline label - visible with data', 'field_11': 'hidden field', 'field_12': 'hidden field', 'field_13': 'hidden field', 'field_14': 'hidden field', 'field_15': 'hidden field', 'field_16': 'hidden field', 'field_17': 'hidden field', 'field_18': 'hidden field', 'field_19': 'hidden field', 'field_20': 'hidden field', 'field_21': 'hidden field', 'field_22': 'hidden field', 'field_23': 'hidden field', });
lyr_NATURALATTRACTION_13.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});