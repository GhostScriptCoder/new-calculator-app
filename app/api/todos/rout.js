import { NextResponse } from "next/server";

let naamSave = "Raju";
let kaamSave = "Padhna";

export async function GET() {
  return NextResponse.json({
    jawab: "GET mein mila: " + naamSave + " - " + kaamSave,
  });
}

export async function POST(req) {
  const body = await req.json();
  naamSave = body.naam;
  kaamSave = body.kaam;

  return NextResponse.json({
    jawab: "POST ne save kiya: " + naamSave + " - " + kaamSave,
  });
}

// PUT: Naam aur kaam dono update karna
export async function PUT(req) {
  const body = await req.json();
  naamSave = body.naam;
  kaamSave = body.kaam;

  return NextResponse.json({
    jawab: "PUT ne dono badla: " + naamSave + " - " + kaamSave,
  });
}

// PATCH: Sirf kaam update karna (naam wahi rahega)
export async function PATCH(req) {
  const body = await req.json();
  kaamSave = body.kaam;

  return NextResponse.json({
    jawab: "PATCH ne sirf kaam badla: " + naamSave + " - " + kaamSave,
  });
}


export async function DELETE() {
  naamSave = "";
  kaamSave = "";

  return NextResponse.json({
    jawab: "DELETE ne sab mita diya: " + naamSave + " - " + kaamSave,
  });
}
