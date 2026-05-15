from flask import Flask
from flask_restful import Api, Resource, reqparse, fields, marshal_with
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS


app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///c:/users/Administrator/insuranceclaim.db'
CORS(app)
api = Api(app)
db = SQLAlchemy(app)

#dbModel
class Claim(db.Model):
    id = db.Column(db.Integer,primary_key=True)
    policy_no = db.Column(db.String(30),nullable=False)
    claim_amount = db.Column(db.Integer,nullable=False)
    claim_status = db.Column(db.String(20),nullable=False)

# SERIALIZATION

claim_fields = {
    'id': fields.Integer,
    'policy_no': fields.String,
    'claim_amount': fields.Integer,
    'claim_status': fields.String
}

# REQUEST PARSER
parser = reqparse.RequestParser()
parser.add_argument('policy_no',type=str,required=True)

parser.add_argument('claim_amount',type=int,required=True)

parser.add_argument('claim_status',type=str,required=True)


class ClaimListResource(Resource):
    @marshal_with(claim_fields)
    def get(self):
        return Claim.query.all()

    @marshal_with(claim_fields)
    def post(self):
        args = parser.parse_args()
        new_claim = Claim(
            policy_no=args['policy_no'],
            claim_amount=args['claim_amount'],
            claim_status=args['claim_status']
        )
        db.session.add(new_claim)
        db.session.commit()
        return new_claim, 201


# GET ONE + UPDATE + DELETE

class ClaimResource(Resource):
    @marshal_with(claim_fields)
    def get(self, id):
        claim = Claim.query.get_or_404(id)
        return claim

    @marshal_with(claim_fields)
    def put(self, id):
        args = parser.parse_args()
        claim = Claim.query.get(id)
        claim.policy_no = args['policy_no']
        claim.claim_amount = args['claim_amount']
        claim.claim_status = args['claim_status']
        db.session.commit()
        return claim

    def delete(self, id):
        claim = Claim.query.get(id)
        db.session.delete(claim)
        db.session.commit()
        return '', 204


# API ROUTES

api.add_resource(ClaimListResource,"/claim")

api.add_resource(ClaimResource,"/claim/<int:id>")


# MAIN

if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run()