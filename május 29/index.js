class Vendor{
    #itemList
    #noItemCallback
    #itemCallback

    set noItemCallback(value){
        this.#noItemCallback=value
    }
    set itemCallback(value){
        this.#itemCallback=value
    }
    constructor(itemList){
        this.#itemList=itemList
    }
    sellSomething(){
        if(this.#itemList.length===0){
            this.#noItemCallback('Nincs eladni való termék')
        }else{
            this.#itemCallback(this.#itemList.pop())
        }
    }

    sellSomethingPromise(){
        return new Promise((resolve, reject)=>{
            setTimeout(()=>{
                if(this.#itemList===0){
                    reject('Nincs eladni való termék')
                }else{
                    resolve(this.#itemList.pop())
                }
            },1000)
        })
    }
}

class Client{
    #vendor
    /**
     * 
     * @param {Vendor} vendor 
     */
    constructor(vendor){
        this.#vendor=vendor
        this.#vendor.noItemCallback=(message)=>{
            console.log(`A kliens nem vett semmit mert: ${message}`)
        }
        this.#vendor.itemCallback=(item)=>{
            console.log(`A kliens vett egy ${item}`)
        }
    }
    buyFromSeller(){
        this.#vendor.sellSomething();
    }

    buyFromSellerPromise(){
        this.#vendor.sellSomethingPromise().then((item)=>{
            console.log(`A kliens vett egy ${item}`)
        })
        .catch((reson)=>{
            console.log(`A kliens nem vett semmit mert: ${reson}`)
        })
        .finally(()=>{
            console.log('vége van')
        })
    }
}
const vendor=new Vendor(['alma'])
const client =new Client(vendor)
client.buyFromSellerPromise()