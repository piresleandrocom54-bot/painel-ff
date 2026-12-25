let miraAtivada = false;

export default function handler(req, res) {
    if(req.method === 'POST'){
        try{
            const body = req.body;
            miraAtivada = body.ativar;
            res.status(200).json({ok:true});
        }catch{
            res.status(400).json({erro:'Requisição inválida'});
        }
    }else{
        res.status(200).json({ativado: miraAtivada});
    }
}
