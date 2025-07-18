import type { NextFunction, Request, Response } from "express";

export function globalErrorHandler(error: Error, req: Request, res: Response, next: NextFunction) { // 4 arguments, c'est spécifique à Express
  // Plusieurs façon d'appeler ce middleware :
  // - dans un controlleur en amont, `next(error)`
  // - depuis Express 5, il suffit de throw une erreur dans un controlleur async pour que l'erreur soit transmise ici
  
  console.error(error);

  // Serveur errors (toutes les erreurs non controllées) : 500
  // - Ex : la BDD plante
  // - Ex : on a fait une erreur de syntaxe
  res
    .status(500)
    .json({
      status: 500,
      error: "Internal server error"
    });
}
