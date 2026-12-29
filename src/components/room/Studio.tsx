import { useMemo } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const ink='#0B0E17', night='#151A28', slate='#262D40', steel='#9AA3B8', paper='#E8EAF2', gold='#FFB454', blue='#5B8CFF';
type Box = [number,number,number,number,number,number,string,number?];

// Bake the small architectural details into a single draw call.
function architecture() {
	const boxes: Box[] = [
		[0,-.15,0,8.15,.28,8.15,slate],
		[0,-.26,0,8.12,.06,8.12,blue],
		[-4.04,2,0,.14,4,8.12,slate],[0,2,-4.04,8,4,.14,slate],
		[-4,4,0,.22,.08,8.16,steel],[0,4,-4,8,.08,.22,steel],
		[-3.91,.14,0,.12,.28,8,ink],[0,.14,-3.91,8,.28,.12,ink],
		[-3.83,3.72,0,.06,.045,8,gold],[0,3.72,-3.83,8,.045,.06,gold],
		[-3.9,3.86,0,.23,.24,8,night],[0,3.86,-3.9,8,.24,.23,night],
		[0,.018,-.18,4.3,.04,4.4,night],[0,.045,-.18,4,.025,4.1,steel],
		[0,.065,-.18,3.94,.025,4.04,slate],
		[.5,2.61,-3.88,5.3,1.94,.16,ink],[.5,2.61,-3.78,5.04,1.74,.04,blue],
		[.5,1.61,-3.8,5.5,.1,.26,steel],
	];
	for(let i=0;i<20;i++){
		const x=-3.8+i*.4;
		const split=(i*7%11)*.4-2;
		boxes.push([x,0,(split-4)/2,.39,.02,split+3.98,slate],[x,0,(split+4)/2,.39,.02,3.98-split,slate]);
	}
	for(let i=0;i<16;i++){
		const x=-1.86+i*.313, h=.34+(i*7%9)*.1;
		boxes.push([x,1.75+h/2,-3.735,.32,h,.04,i%2?slate:night]);
		for(let j=0;j<Math.floor(h/.17);j++){
			for(let k=0;k<2;k++) if((i+j*3+k)%4!==0)
				boxes.push([x-.07+k*.14,1.83+j*.17,-3.705,.06,.07,.02,(i+j+k)%3?blue:gold]);
		}
	}
	for(const x of [-.8,.5,1.8]) boxes.push([x,2.61,-3.66,.075,1.86,.08,ink]);
	for(const z of [-1.96,1.6]) boxes.push([0,.083,z,3.5,.012,.035,gold]);
	for(const x of [-1.75,1.75]) boxes.push([x,.083,-.18,.035,.012,3.6,gold]);
	for(let i=0;i<3;i++){
		boxes.push([-3.84,2.6,-3.3+i*.48,.24,1.38,.23,night],[-3.69,2.6,-3.3+i*.48,.04,1.18,.07,i===1?gold:blue]);
	}
	// Cabinet, computer tower and cooling fans sit alongside the desk.
	boxes.push([1.98,.45,-3.19,.98,.88,1.18,night],[1.98,.93,-3.19,1.05,.08,1.24,steel]);
	for(let i=0;i<3;i++) boxes.push([1.98,.18+i*.28,-2.58,.93,.25,.05,slate],[1.98,.23+i*.28,-2.54,.34,.03,.05,steel]);
	boxes.push([1.98,1.54,-3.18,.65,1.12,.91,ink],[2.315,1.54,-3.18,.03,.94,.77,slate],[2.34,1.17,-3.18,.03,.03,.74,blue]);
	boxes.push([0,.875,-2.98,.88,.05,.32,ink],[.65,.89,-2.99,.14,.07,.21,steel]);
	for(let i=0;i<12;i++) for(let j=0;j<4;j++) boxes.push([-.38+i*.069,.91,-3.08+j*.066,.055,.025,.05,i===0?gold:steel]);
	// Upholstered lounge chair and coffee table.
	boxes.push([2.87,.29,.61,1.58,.44,2.6,night],[3.53,.84,.61,.36,1.18,2.58,slate]);
	for(const z of [-.45,1.67]) boxes.push([2.86,.55,z,1.62,.88,.39,slate]);
	for(const z of [.1,1.12]) boxes.push([2.75,.59,z,1.18,.29,.98,steel],[3.24,1.02,z,.28,.86,.98,steel]);
	boxes.push([2.9,1.04,1.22,.26,.58,.55,gold,.21],[2.9,1.04,-.01,.26,.56,.56,blue,.25]);
	boxes.push([.76,.58,.61,1.4,.11,1.65,gold],[.63,.69,.72,.62,.09,.81,night,.16],[.63,.76,.72,.55,.06,.72,paper,.16]);
	for(const x of [.22,1.3]) for(const z of [0,1.24]) boxes.push([x,.31,z,.09,.51,.09,ink]);
	for(const z of [1.35,2.25]){
		boxes.push([-3.46,1.2,z,.6,2.4,.09,night]);
	}
	boxes.push([-3.52,2.45,1.8,.86,.11,1.16,steel]);
	for(const x of [-.4,.4]){
		boxes.push([x,.82,-2.1,.06,.38,.08,steel],[x,1,-2.1,.1,.075,.42,night]);
	}
	boxes.push([0,1.39,-1.77,.48,.05,.03,gold],[0,1.6,-1.84,.52,.22,.16,slate]);
	const parts=boxes.map(([x,y,z,w,h,d,c,angle=0])=>{
		const g=new THREE.BoxGeometry(w,h,d);
		const rgb=new THREE.Color(c);
		const colors=new Float32Array(g.attributes.position.count*3);
		for(let i=0;i<colors.length;i+=3) rgb.toArray(colors,i);
		g.setAttribute('color',new THREE.BufferAttribute(colors,3));
		return g.rotateY(angle).translate(x,y,z);
	});
	return mergeGeometries(parts);
}

function Plant({x,z}:{x:number;z:number}){
	return <group scale={z > 0 ? .73 : .92} position={[x,0,z]}>
		<mesh position={[0,.31,0]}><cylinderGeometry args={[.4,.28,.62,8]}/><meshStandardMaterial color={paper} flatShading/></mesh>
		{Array.from({length:10},(_,i)=><group key={i} rotation={[0,i*2.4,0]}>
			<mesh position={[0,1.02+i*.05,.29]} rotation={[.9-i*.083,0,0]} scale={[.18,.76,.14]}>
				<octahedronGeometry/><meshStandardMaterial color={i%2?steel:blue} flatShading/>
			</mesh>
		</group>)}
	</group>
}

export function Studio(){
	const shell=useMemo(() => architecture(),[]);
	return <>
		<mesh geometry={shell} castShadow receiveShadow><meshStandardMaterial vertexColors flatShading roughness={1}/></mesh>
		<Plant x={-2.82} z={-2.98}/><Plant x={2.92} z={2.86}/>
		<mesh position={[2.47,3.07,-3.72]}><circleGeometry args={[.21,24]}/><meshBasicMaterial color={paper}/></mesh>
		{[1.31,1.78].map(y=><mesh key={y} position={[1.98,y,-2.71]}><torusGeometry args={[.18,.024,6,20]}/><meshBasicMaterial color={blue}/></mesh>)}
		<mesh position={[1.19,.79,.17]}><cylinderGeometry args={[.13,.11,.3,12]}/><meshStandardMaterial color={paper}/></mesh>
	</>;
}
