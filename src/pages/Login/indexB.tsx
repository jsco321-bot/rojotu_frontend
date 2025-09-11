import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { v4 as uuidv4 } from "uuid";
import Swal from "sweetalert2";
import { login } from '../../features/auth/authSlice';
import { AppDispatch } from '../../redux/store';
import { useNavigate } from 'react-router-dom';
import { getApuUrl } from '../../utils/config';
import { decryptData, encryptData } from '../../utils/Decrypt';
import { addClothingItem, resetcart, setStatus } from '../../features/cart/cartSlice';


const LoginB: React.FC = () => {


  const [imageSrc, setImageSrc] = useState("");
  const [isMobile, setIsMobile] = useState<boolean>(false);

  const [backendResponse, setBackendResponse] = useState<any>(null); 
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handleSubmit = () => {
    const params = new URLSearchParams(window.location.search);
    const usuarioUrl = params.get("usuario");

    
    const keyUrl = params.get("key");

    if (!usuarioUrl || !keyUrl) {
      navigate('/login');
      return Swal.fire({ html: '<p>usuario incorrecto</p> <br> <strong>#RojotúViveTuEscencia</strong>', icon: 'info', confirmButtonColor: "#E31A2A" });
    }

    const url = getApuUrl("/authUser_B");

    const raw = JSON.stringify({
      usuario: encryptData(usuarioUrl).data,
      key: keyUrl
    });

    

    const requestOptions = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: raw
        };

    fetch(url,requestOptions) 
      .then((response) => response.json())
      .then((data) => {setBackendResponse(data);
        return data;
      })
      .then(({code, data }) => {
      
                      dispatch(resetcart())
      
                      if (code !== 200) {
                          return Swal.fire({ html: '<p>usuario incorrecto</p> <br> <strong>#RojotúViveTuEscencia</strong>', icon: 'info', confirmButtonColor: "#E31A2A" });
                      }
      
                      if(!data?.is_editable || data?.is_editable === 0){
                          navigate('/login');
                          return Swal.fire({ html: '<p>Nuestra campaña de selecion de prendas de la colección 2026 ha finalizado, te invitamos a estar atentos a las comunicaciones para su entrega el proximo año.</p> <br> <strong>#RojotúViveTuEscencia</strong>', icon: 'info', confirmButtonColor: "#E31A2A" });
                      }
      
                      const user = data?.user
                      const nombre = data?.nombre
                      const token = data?.token;
                      const rol = data?.rol;
                      const gender = data?.genero;
                      const climate = data?.clima;
                      const grupo = data?.grupo;
                      const cargo = data?.cargo;
                      const pais = data?.pais;
                      const identidad = data?.identidad;
                      const prendas_superiores = data?.prendas_superiores;
                      const prendas_inferiores = data?.prendas_inferiores;
                      const prendas_otros = data?.prendas_otros;
                      const total = data?.total
                      const correo = data?.correo
                      const url_3d = data?.url_3d
                      const primer_ingreso = data?.primer_ingreso
                      const administrador = data?.administrador;
                      const dashboard = data?.dashboard;
      
                      const rolDecrypted = decryptData(rol).data
      
                      const combineReducers: any = {
                          user,
                          nombre,
                          token,
                          rol,
                          gender,
                          climate,
                          grupo,
                          cargo,
                          pais,
                          identidad,
                          prendas_superiores,
                          prendas_inferiores,
                          prendas_otros,
                          total,
                          correo,
                          url_3d,
                          primer_ingreso,
                          administrador,
                          dashboard
                      }
      
      
                      handleRecoverCart({ prendas_superiores, prendas_inferiores, prendas_otros }, token, rolDecrypted).then(() => {
                          dispatch(login(combineReducers));
                          navigate('/');
                      })
                  })
                  .catch((error) => {
                      console.error('Error:', error);
                      setBackendResponse('error carga carrito');
                      return;
                  });
          };

     const handleRecoverCart = async (limits: { prendas_superiores: number; prendas_inferiores: number; prendas_otros: number; }, token: string, rol: string) => {
           const url = getApuUrl("/buscarCarrito");
   
           const requestOptions = {
               method: "POST",
               headers: {
                   "Content-Type": "application/json",
                   token
               }
           };
   
           fetch(url, requestOptions)
               .then((response) => response.json())
               .then(({ code, data }) => {
   
                   if (code !== 200) {
                       console.log("Error al intentar obtener el carrito");
                       return;
                   }
   
                   if (data) {
                       if (data.carrito) {
                           if (data.carrito.length > 0) {
   
                               const cartOrderId = {
                                   LUNES: uuidv4(),
                                   MARTES: uuidv4(),
                                   MIERCOLES: uuidv4(),
                                   JUEVES: uuidv4(),
                                   VIERNES: uuidv4(),
                                   SABADO: uuidv4(),
                               }
   
                               data.carrito.map((product: Product) => {
   
                                   if (rol === "BACK") {
                                       return dispatch(addClothingItem({ product, talla: product.talla, limits, id: data.carrito_id, rol }))
                                   } else if (rol === "FRONT") {
   
                                       if (product.dia === "LUNES") {
                                           product.prenda.id_order = cartOrderId[product.dia];
                                           product.prenda.dias = product.dia;
   
                                           return dispatch(addClothingItem({ product, talla: product.talla, limits, id: data.carrito_id, rol }))
                                       }
   
                                       if (product.dia === "MARTES") {
                                           product.prenda.id_order = cartOrderId[product.dia];
                                           product.prenda.dias = product.dia;
   
                                           return dispatch(addClothingItem({ product, talla: product.talla, limits, id: data.carrito_id, rol }))
                                       }
   
                                       if (product.dia === "MIERCOLES") {
                                           product.prenda.id_order = cartOrderId[product.dia];
                                           product.prenda.dias = product.dia;
   
                                           return dispatch(addClothingItem({ product, talla: product.talla, limits, id: data.carrito_id, rol }))
                                       }
   
                                       if (product.dia === "JUEVES") {
                                           product.prenda.id_order = cartOrderId[product.dia];
                                           product.prenda.dias = product.dia;
   
                                           return dispatch(addClothingItem({ product, talla: product.talla, limits, id: data.carrito_id, rol }))
                                       }
   
                                       if (product.dia === "VIERNES") {
                                           product.prenda.id_order = cartOrderId[product.dia];
                                           product.prenda.dias = product.dia;
   
                                           return dispatch(addClothingItem({ product, talla: product.talla, limits, id: data.carrito_id, rol }))
                                       }
   
                                   } else {
                                       return navigate('/login');
                                   }
   
                                   return null;
   
                               });
   
   
                               dispatch(setStatus({ status: data.estado }));
                           }
                       }
                   }
   
               })
       }       
      




  useEffect(() => {
    handleSubmit();
  }, []);



    useEffect(() => {
          const loadImage = async () => {
  
              try {
                  const image = isMobile ? await import(`../../assets/baner-rojo-tu-login-n-m.jpg`) : await import(`../../assets/baner-rojo-tu-login-n.jpg`);
                  setImageSrc(image.default);
              } catch (error) {
                  console.log("Error al cargar la imagen de login");
                  const image = await import(`../../assets/baner-rojo-tu-login-n.jpg`);
                  setImageSrc(image.default);
  
              }
          };
  
          loadImage();
      }, [isMobile]);
  
      useEffect(() => {
          const mediaQuery = window.matchMedia('(max-width: 1025px)');
  
          // Define la función de callback que se ejecuta cuando cambia la condición
          const handleMediaChange = (event: MediaQueryListEvent) => {
              setIsMobile(event.matches);
          };
  
          // Establece el valor inicial
          setIsMobile(mediaQuery.matches);
  
          // Escucha los cambios en la condición
          mediaQuery.addEventListener('change', handleMediaChange);
  
          // Limpia el event listener cuando el componente se desmonta
          return () => mediaQuery.removeEventListener('change', handleMediaChange);
      }, []);



  return (
    <div>
      <h2>Ingreso Bewell</h2>
      
      <div style={{ marginTop: "20px" }}>
        <h3>Respuesta del backend:</h3>
        {backendResponse ? (
          <pre>{JSON.stringify(backendResponse, null, 2)}</pre>
        ) : (
          <p>Cargando...</p>
        )}
      </div>
    </div>
  );
};

export default LoginB;


