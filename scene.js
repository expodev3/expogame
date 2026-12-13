V=document.createElement('style');V.innerHTML='body{margin: 0px;overflow: hidden;touch-action:none;position:fixed;-webkit-user-select: none;-moz-user-select: none;-ms-user-select: none;user-select: none;}canvas{display:block;}';document.head.appendChild(V);V=document.createElement('meta');V.name='viewport';V.charset='utf-8';V.content="width=device-width,user-scalable=no";document.body.appendChild(V)


			var camera, scene, renderer;
			var mesh;

			init();


			function init() {

				camera = new THREE.PerspectiveCamera( 70, window.innerWidth / window.innerHeight, .01, 1000 );
				camera.position.z = 10;

				scene = new THREE.Scene();
				
				renderer = new THREE.WebGLRenderer( { antialias: true } );
				renderer.setPixelRatio( window.devicePixelRatio );
				renderer.setSize( window.innerWidth, window.innerHeight );
				document.body.appendChild( renderer.domElement );

				controls = new THREE.OrbitControls( camera, renderer.domElement );
controls.F=function(){}



				window.addEventListener( 'resize', onWindowResize, false );

			}

			function onWindowResize() {

				camera.aspect = window.innerWidth / window.innerHeight;
				camera.updateProjectionMatrix();
				renderer.setSize( window.innerWidth, window.innerHeight );

			}

var animates=[];
			function animate() {
				requestAnimationFrame( animate );
controls.F();
for(var i=0;i<animates.length;i++){
    animates[i]();
}
				renderer.render( scene, camera );

			}
animate();


/*
txd=new THREE.ImageUtils.loadTexture('res/grid.png');
txd.magFilter=THREE.NearestFilter;
txd.wrapS=txd.wrapT=THREE.RepeatTexture;
txd.repeat.set(100,100);
gm=new THREE.PlaneGeometry(1000,1000,1,1);gm.rotateX(-Math.PI/2);
mt=new THREE.MeshBasicMaterial({map:txd});
demo=new THREE.Mesh(gm,mt);
scene.add(demo);

demo.onTouch=function(v){
adj=5
controls.goX=Math.floor((v.x+(adj/2))/adj)*adj,
controls.goZ=Math.floor((v.z+(adj/2))/adj)*adj}

				controls.goX=controls.goZ=0;
controls.F=function(){
xv=(controls.target.x-controls.goX)*-.05;
zv=(controls.target.z-controls.goZ)*-.05;
controls.target.x+=xv
controls.target.z+=zv
camera.position.x+=xv
camera.position.z+=zv
}
*/


