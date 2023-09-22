import Hotjar from '@hotjar/browser';



// src/react.tsx
export const Hotjar_code = () => {

   
    const siteId = 3662138;
const hotjarVersion = 6;

return (
    Hotjar.init(siteId, hotjarVersion)
)


  };