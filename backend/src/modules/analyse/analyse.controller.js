
import axios from 'axios'

export const analyseTextController = async (req, res) => {
    try {
        const { essay } = req.body;

        console.log(essay);


        const { data } = await axios.post(
            `${process.env.PYTHON_API_URL}/predict`,
            {
                essay,
            }
        );

        res.status(200).json({
            success: true,
            data
        })


    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
