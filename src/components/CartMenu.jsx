export default function CartMenu({cartItems, removeCartItem, buyAll}){
    let total = cartItems.reduce((acc, element) => acc + element.price, 0);

    return(
        <>
            <div class="offcanvas offcanvas-end" tabindex="-1" id="offcanvasExample" aria-labelledby="offcanvasExampleLabel">
                <div class="offcanvas-header">
                    <h5 class="offcanvas-title" id="offcanvasExampleLabel">CARRELLO</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                </div>
                <div class="offcanvas-body">
                    <div>
                        Rivedi il tuo ordine / completa l'acquisto
                    </div>

                    <ul class="list-group list-group-flush mt-4">
                        {cartItems?.map(item =>{
                            return(
                                <li className="list-group-item d-flex">
                                    <img className="me-2" src={item.background_image} alt="" style={{height:'40px', width:'60px'}} />
                                    <p className="my-auto fs-7">
                                        <small>{item.name}</small>
                                    </p>
                                    <p className="my-auto ms-auto fs-7"><small>{`${item.price} €`}</small></p>
                                    <button className="btn btn-outline-dark ms-3" onClick={()=>removeCartItem(item.id)}>
                                        <i class="bi bi-trash3"></i>
                                    </button>
                                </li>
                            )
                        })}
                        <li className="list-group-item">
                            <p>{`TOTALE: ${total} €`}</p>
                        </li>
                    </ul>
                    <div className="d-flex mt-4">
                        <button className="btn btn-outline-dark mx-auto" onClick={()=>buyAll()}>
                            <span className="fs-5">PAGA</span>
                            <i class="bi bi-credit-card ms-3 fs-5"></i>
                        </button>

                    </div>

                </div>
            </div>
        </>
    )
}