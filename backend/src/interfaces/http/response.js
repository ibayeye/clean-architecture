export const successResponse = (res, data, statusCode = 200) => {
    return res.status(statusCode).json({
        status: "success",
        error: null,
        data: data
    })
}

export const errorResponse = (res, error, statusCode = 400) => {
    return res.status(statusCode).json({
        status: "error",
        error: error,
        data: null
    })
}