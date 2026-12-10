import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
export default function Playground({section, height=610}) {
 const url=useBaseUrl('/playground.html');
 return <iframe className="playground-frame" title={section ? 'Interactive '+section+' simulation' : 'Inference engineering interactive playground'} src={url+(section?'?section='+encodeURIComponent(section):'')} height={height} loading="lazy"/>;
}