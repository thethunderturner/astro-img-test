function Unoptimized() {
    return <img src="/src/assets/rick-astley.png" alt="rick"/>
}

function Optimized({ image }) {
    return <img src={image.src} alt="rick" loading="lazy"/>;
}

export { Unoptimized, Optimized};