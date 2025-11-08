import 'package:flutter/material.dart';
import 'package:flutter_map/flutter_map.dart';
import 'package:latlong2/latlong.dart';
import 'package:image_picker/image_picker.dart';
import 'dart:io';
import 'package:http/http.dart' as http;
import 'package:http_parser/http_parser.dart';
import 'dart:convert';

void main()=>runApp(MyApp());

class MyApp extends StatelessWidget {
  @override Widget build(BuildContext context) => MaterialApp(home: Home());
}

class Home extends StatefulWidget {
  @override _HomeState createState()=>_HomeState();
}

class _HomeState extends State<Home>{
  List pins = [];
  String text = '';
  File? image;
  final picker = ImagePicker();

  @override
  void initState(){
    super.initState();
    fetchPins();
  }

  fetchPins() async {
    try {
      final r = await http.get(Uri.parse('http://10.0.2.2:4000/api/reports/pins'));
      if (r.statusCode == 200) {
        setState(() => pins = json.decode(r.body));
      }
    } catch (e) {
      print('fetch error: $e');
    }
  }

  pickImage() async {
    final picked = await picker.pickImage(source: ImageSource.camera);
    if (picked != null) setState(()=> image = File(picked.path));
  }

  submit() async {
    var uri = Uri.parse('http://10.0.2.2:4000/api/reports');
    var request = http.MultipartRequest('POST', uri);
    request.fields['text'] = text;
    if (image != null) {
      request.files.add(await http.MultipartFile.fromPath('media', image!.path, contentType: MediaType('image','jpeg')));
    }
    final resp = await request.send();
    if (resp.statusCode == 200) {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Submitted')));
    } else {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Error')));
    }
  }

  @override Widget build(BuildContext ctx){
    return Scaffold(
      appBar: AppBar(title: Text('CitySense Mobile')),
      body: Column(children:[
        Expanded(
          child: FlutterMap(
            options: MapOptions(center: LatLng(12.97,77.59), zoom: 13),
            children: [
              TileLayer(urlTemplate: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'),
            ],
          )
        ),
        Padding(
          padding: EdgeInsets.all(8),
          child: Column(children:[
            TextField(onChanged:(v)=>text=v, decoration: InputDecoration(hintText:'Describe issue')),
            Row(children:[
              ElevatedButton(onPressed: pickImage, child: Text('Camera')),
              SizedBox(width:8),
              ElevatedButton(onPressed: submit, child: Text('Submit')),
            ])
          ]),
        )
      ]),
    );
n}
