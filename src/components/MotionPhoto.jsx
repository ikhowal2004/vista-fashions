import React from "react";

export function ShutterPhoto({src, alt}) {
  return <div className="shutterPhoto" key={src}>
    <img src={src} alt={alt}/>
    <div className="photoSlices" aria-hidden="true">
      {Array.from({length: 8}, (_, index) => (
        <div key={index} className="photoSlice" style={{"--slice":index}}>
          <img src={src} alt="" />
        </div>
      ))}
    </div>
  </div>;
}

export function TiltPhoto({src, alt, loading}) {
  function tilt(event) {
    if(event.pointerType !== "mouse") return;
    const frame = event.currentTarget;
    const box = frame.getBoundingClientRect();
    frame.style.setProperty("--yaw", ((event.clientX-box.left)/box.width-.5)*12+"deg");
    frame.style.setProperty("--pitch", (.5-(event.clientY-box.top)/box.height)*10+"deg");
  }
  function reset(event) {
    event.currentTarget.style.removeProperty("--yaw");
    event.currentTarget.style.removeProperty("--pitch");
  }
  return <div className="tiltPhoto" onPointerMove={tilt} onPointerLeave={reset}><img key={src} src={src} alt={alt} loading={loading}/></div>;
}
