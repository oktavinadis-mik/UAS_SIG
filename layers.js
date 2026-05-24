var wms_layers = [];


        var lyr_Satelit_Indonesia_0 = new ol.layer.Tile({
            'title': 'Satelit_Indonesia',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_BATASDESA_1 = new ol.format.GeoJSON();
var features_BATASDESA_1 = format_BATASDESA_1.readFeatures(json_BATASDESA_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BATASDESA_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BATASDESA_1.addFeatures(features_BATASDESA_1);
var lyr_BATASDESA_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BATASDESA_1, 
                style: style_BATASDESA_1,
                popuplayertitle: 'BATAS DESA',
                interactive: true,
                title: '<img src="styles/legend/BATASDESA_1.png" /> BATAS DESA'
            });
var format_FASKES_2 = new ol.format.GeoJSON();
var features_FASKES_2 = format_FASKES_2.readFeatures(json_FASKES_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FASKES_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FASKES_2.addFeatures(features_FASKES_2);
var lyr_FASKES_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FASKES_2, 
                style: style_FASKES_2,
                popuplayertitle: 'FASKES',
                interactive: true,
                title: '<img src="styles/legend/FASKES_2.png" /> FASKES'
            });

lyr_Satelit_Indonesia_0.setVisible(true);lyr_BATASDESA_1.setVisible(true);lyr_FASKES_2.setVisible(true);
var layersList = [lyr_Satelit_Indonesia_0,lyr_BATASDESA_1,lyr_FASKES_2];
lyr_BATASDESA_1.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'LCODE': 'LCODE', 'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_FASKES_2.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'LCODE': 'LCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'TIPRST': 'TIPRST', 'JPLYRS': 'JPLYRS', 'ALAMAT': 'ALAMAT', });
lyr_BATASDESA_1.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'LCODE': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_FASKES_2.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'LCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'TIPRST': 'TextEdit', 'JPLYRS': 'TextEdit', 'ALAMAT': 'TextEdit', });
lyr_BATASDESA_1.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'LCODE': 'no label', 'WADMKC': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_FASKES_2.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'LCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'TIPRST': 'no label', 'JPLYRS': 'no label', 'ALAMAT': 'no label', });
lyr_FASKES_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});