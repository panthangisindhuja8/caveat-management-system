from flask import Flask, render_template, request, jsonify
import mysql.connector
from config import Config
import logging
from datetime import datetime

app = Flask(__name__)
app.config.from_object(Config)

logging.basicConfig(
    filename='logs/app.log',
    level=logging.ERROR,
    format='%(asctime)s %(levelname)s %(message)s'
)

def get_db():
    return mysql.connector.connect(**Config.DB_CONFIG)

# @app.route('/')
# def caveat():

#     db = get_db()
#     cursor = db.cursor()

#     current_year = datetime.now().year

#     cursor.execute(
#         "SELECT MAX(caveat_no) FROM caveat WHERE year=%s",
#         (current_year,)
#     )

#     result = cursor.fetchone()

#     next_no = 1 if result[0] is None else result[0] + 1

#     cursor.close()
#     db.close()

#     return render_template(
#         "caveat.html",
#         caveat_no=next_no,
#         year=current_year
#     )

@app.route('/')
def caveat():

    return render_template("caveat.html")
    


from datetime import datetime





# @app.route('/save_caveat', methods=['POST'])
# def save_caveat():

#     try:

#         db = get_db()
#         cursor = db.cursor()

#         data = request.form

#         current_year = datetime.now().year

#         # ================= GET NEXT CAVEAT NUMBER =================

#         cursor.execute(
#             "SELECT MAX(caveat_no) FROM caveat WHERE year=%s",
#             (current_year,)
#         )

#         result = cursor.fetchone()

#         next_no = 1 if result[0] is None else result[0] + 1

#         # ================= INSERT =================

#         cursor.execute("""

#             INSERT INTO caveat (

#                 caveat_no,
#                 year,
#                 caveat_date,
#                 district,
#                 court_name,
#                 case_type,
#                 case_no,
#                 case_year,
#                 barcode,
#                 caveator_name

#             )

#             VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)

#         """, (

#             next_no,
#             current_year,

#             data['caveat_date'],

#             data['district'],
#             data['court_name'],
#             data['case_type'],
#             data['case_no'],
#             data['case_year'],
#             data['barcode'],
#             data['caveator_name']

#         ))

#         db.commit()

#         return jsonify({

#             "success": True,

#             "caveat_no": next_no,
#             "year": current_year

#         })

#     except Exception as e:

#         return jsonify({
#             "success": False,
#             "error": str(e)
#         })

#     finally:

#         cursor.close()
#         db.close()

@app.route('/save_caveat', methods=['POST'])
def save_caveat():

    try:

        db = get_db()
        cursor = db.cursor()

        data = request.form


        # ================= GET VALUES =================

        caveat_category = data['caveat_category'].strip()

        caveat_date = data['caveat_date'].strip()

        district = data['district'].strip()

        court_name = data['court_name'].strip()

        case_type = data['case_type'].strip()

        case_no = data['case_no'].strip()

        case_year = data['case_year'].strip()

        barcode = data['barcode'].strip()

        caveator_name = data['caveator_name'].strip()


        # ================= VALIDATION =================

        if not caveat_category:

            return jsonify({
                "success": False,
                "error": "Select Caveat Category ❌"
            })

        if not caveat_date:

            return jsonify({
                "success": False,
                "error": "Select Caveat Date ❌"
            })

        if not district:

            return jsonify({
                "success": False,
                "error": "Select District ❌"
            })

        if not court_name:

            return jsonify({
                "success": False,
                "error": "Select Court Name ❌"
            })

        if not case_type:

            return jsonify({
                "success": False,
                "error": "Select Case Type ❌"
            })

        if not case_no:

            return jsonify({
                "success": False,
                "error": "Enter Case Number ❌"
            })

        if not case_year:

            return jsonify({
                "success": False,
                "error": "Enter Case Year ❌"
            })

        if not caveator_name:

            return jsonify({
                "success": False,
                "error": "Enter Caveator Name ❌"
            })


        # ================= CURRENT YEAR =================

        current_year = datetime.now().year


        # ================= GET NEXT CAVEAT NUMBER =================

        cursor.execute(

            "SELECT MAX(caveat_no) FROM caveat WHERE year=%s",

            (current_year,)
        )

        result = cursor.fetchone()

        next_no = 1 if result[0] is None else result[0] + 1


        # ================= INSERT =================

        cursor.execute("""

            INSERT INTO caveat (

                caveat_no,
                year,
                caveat_category,
                caveat_date,
                district,
                court_name,
                case_type,
                case_no,
                case_year,
                barcode,
                caveator_name

            )

            VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)

        """, (

            next_no,
            current_year,

            caveat_category,
            caveat_date,

            district,
            court_name,
            case_type,
            case_no,
            case_year,
            barcode,
            caveator_name

        ))


        db.commit()


        return jsonify({

            "success": True,

            "caveat_no": next_no,

            "year": current_year

        })

    except Exception as e:

        return jsonify({

            "success": False,

            "error": str(e)

        })

    finally:

        cursor.close()
        db.close()
        
        
@app.route('/get_courts/<district>')
def get_courts(district):

    db = get_db()
    cursor = db.cursor()

    cursor.execute(
        "SELECT court_name FROM courts WHERE district=%s",
        (district,)
    )

    rows = cursor.fetchall()

    cursor.close()
    db.close()

    return jsonify([r[0] for r in rows])

@app.route('/get_adv/<barcode>')
def get_adv(barcode):

    db = get_db()
    cursor = db.cursor()

    cursor.execute(
        "SELECT adv_name FROM advocates WHERE barcode=%s",
        (barcode,)
    )

    row = cursor.fetchone()

    cursor.close()
    db.close()

    return jsonify({
        "found": True if row else False,
        "adv_name": row[0] if row else ""
    })
    
    
@app.route('/check')
def check():

    return render_template("check.html")  
    
@app.route('/search_caveat', methods=['POST'])
def search_caveat():

    db = get_db()
    cursor = db.cursor(dictionary=True)

    data = request.json
    
    cursor.execute("""

    SELECT
        c.*,
        a.adv_name

    FROM caveat c

    LEFT JOIN advocates a
    ON c.barcode = a.barcode

    WHERE

        caveat_category=%s
        AND district=%s
        AND court_name=%s
        AND case_type=%s
        AND case_no=%s
        AND case_year=%s

""", (

    data['caveat_category'],
    data['district'],
    data['court_name'],
    data['case_type'],
    data['case_no'],
    data['case_year']

))
    
    

    # cursor.execute("""
    #     SELECT
    #         c.*,
    #         a.adv_name
    #     FROM caveat c
    #     LEFT JOIN advocates a
    #     ON c.barcode = a.barcode

    #     WHERE
    #         district=%s
    #         AND court_name=%s
    #         AND case_type=%s
    #         AND case_no=%s
    #         AND case_year=%s
    # """, (

    #     data['district'],
    #     data['court_name'],
    #     data['case_type'],
    #     data['case_no'],
    #     data['case_year']
    # ))

    row = cursor.fetchone()

    cursor.close()
    db.close()

    if row:
        return jsonify({
            "found": True,
            "data": row
        })

    return jsonify({
        "found": False
    })
    

@app.route('/wp_entry')
def wp_entry():

    return render_template('wp_entry.html')


@app.route('/save_wp_caveat', methods=['POST'])
def save_wp_caveat():

    try:

        db = get_db()
        cursor = db.cursor()

        data = request.form

        current_year = datetime.now().year

        # GET NEXT CAVEAT NUMBER
        cursor.execute(

            "SELECT MAX(caveat_no) FROM wp_caveat WHERE year=%s",

            (current_year,)
        )

        result = cursor.fetchone()

        next_no = 1 if result[0] is None else result[0] + 1


        # INSERT DATA
        cursor.execute("""

            INSERT INTO wp_caveat (

                caveat_no,
                year,
                caveat_category,
                caveator_name,
                district,
                caveat_text

            )

            VALUES (%s,%s,%s,%s,%s,%s)

        """, (

            next_no,
            current_year,
            data['caveat_category'],
            data['caveator_name'],
            data['district'],
            data['caveat_text']

        ))

        db.commit()


        # RETURN RESPONSE
        return jsonify({

            "success": True,

            "caveat_no": next_no,
            "year": current_year,
            "caveat_category":data['caveat_category'],
            "caveator_name": data['caveator_name'],
            "district": data['district'],
            "caveat_text": data['caveat_text']

        })

    except Exception as e:

        return jsonify({

            "success": False,
            "error": str(e)

        })

    finally:

        cursor.close()
        db.close()




@app.route('/wp_check')
def wp_check():

    return render_template('wp_check.html')


@app.route('/search_wp_caveat', methods=['POST'])
def search_wp_caveat():

    db = get_db()

    cursor = db.cursor(dictionary=True)

    data = request.json

    # search_text = data['search_text']
    
    search_text = data['search_text'].strip()

    if not search_text:

        return jsonify({
        "found": False,
        "error": "Search text required"
        })
    
    

    cursor.execute("""

        SELECT *
        FROM wp_caveat

        WHERE caveat_text LIKE %s

    """, (

        '%' + search_text + '%',

    ))

    rows = cursor.fetchall()

    cursor.close()
    db.close()

    if rows:

        return jsonify({
            "found": True,
            "data": rows
        })

    return jsonify({
        "found": False
    })



























































    
# if __name__ == "__main__":
#     app.run(debug=True)
if __name__ == "__main__":

    print("\n===================================")
    print("SERVER RUNNING 🚀")
    print("OPEN IN BROWSER:")
    print("http://127.0.0.1:5000")
    print("===================================\n")

    app.run(
        debug=True,
        host="127.0.0.1",
        port=5000
    )